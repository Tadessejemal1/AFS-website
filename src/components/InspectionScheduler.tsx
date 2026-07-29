import { useEffect, useMemo, useState } from "react";

const BUSINESS_TZ = "Africa/Addis_Ababa";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function tomorrowIsoDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function fmtLong(iso: string, tz: string) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: tz,
    timeZoneName: "short",
  }).format(new Date(iso));
}

function toSlotIso(date: string, time: string): string | null {
  if (!date || !time) return null;
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  if ([y, m, d, hh, mm].some((n) => Number.isNaN(n))) return null;
  return new Date(Date.UTC(y, m - 1, d, hh - 3, mm, 0)).toISOString();
}

function buildValue(date: string, time: string, timezone: string): SchedulerValue | null {
  const slotIso = toSlotIso(date, time);
  if (!slotIso) return null;
  return {
    slotIso,
    timezone,
    displayLocal: fmtLong(slotIso, timezone),
    displayBusiness: fmtLong(slotIso, BUSINESS_TZ),
  };
}

export type SchedulerValue = {
  slotIso: string;
  timezone: string;
  displayLocal: string;
  displayBusiness: string;
};

export function InspectionScheduler({
  value,
  onChange,
  error,
}: {
  value: SchedulerValue | null;
  onChange: (v: SchedulerValue | null) => void;
  error?: string;
}) {
  const minDate = useMemo(() => tomorrowIsoDate(), []);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [timezone, setTimezone] = useState(BUSINESS_TZ);

  useEffect(() => {
    try {
      const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (detected) setTimezone(detected);
    } catch {
      /* noop */
    }
  }, []);

  useEffect(() => {
    if (!date || !time) return;
    onChange(buildValue(date, time, timezone));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timezone]);

  const handleDateChange = (nextDate: string) => {
    setDate(nextDate);
    onChange(buildValue(nextDate, time, timezone));
  };

  const handleTimeChange = (nextTime: string) => {
    setTime(nextTime);
    onChange(buildValue(date, nextTime, timezone));
  };

  return (
    <div className={`scheduler${error ? " has-err" : ""}`}>
      <span className="sched-label">Preferred Date &amp; Time</span>
      <p className="sched-sub">Choose a weekday visit during business hours (09:00–17:00 EAT).</p>

      <div className="sched-fields">
        <div className="sched-field">
          <label htmlFor="sched-date">Date</label>
          <input
            id="sched-date"
            name="preferredDate"
            type="date"
            min={minDate}
            value={date}
            onChange={(e) => handleDateChange(e.target.value)}
            required
          />
        </div>
        <div className="sched-field">
          <label htmlFor="sched-time">Time</label>
          <input
            id="sched-time"
            name="preferredTime"
            type="time"
            min="09:00"
            max="17:00"
            step={1800}
            value={time}
            onChange={(e) => handleTimeChange(e.target.value)}
            required
          />
        </div>
      </div>

      {value && (
        <div className="sched-selected" aria-live="polite">
          <span className="sched-check" aria-hidden>
            ✓
          </span>
          <div>
            <b>{value.displayLocal}</b>
            {timezone !== BUSINESS_TZ && <em>({value.displayBusiness} at our facility)</em>}
          </div>
        </div>
      )}

      {error && <span className="err">{error}</span>}
    </div>
  );
}
