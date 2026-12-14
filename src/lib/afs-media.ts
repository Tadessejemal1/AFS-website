// Real AFS photos and videos placed in /public/afs. Referenced by public URL
// (served at the site root) so they don't need to pass through the bundler.
const base = "/afs";

export const media = {
  // Branded facility exterior — OEM partner logos + service list (great hero)
  storefront: `${base}/photo_5951999734052490725_y.jpg`,

  // Named real photos (spaces URL-encoded so the public path resolves)
  serviceCenter: `${base}/service%20center.jpg`,
  area: `${base}/area.jpg`,
  repair: `${base}/repair.jpg`,
  paintBooth: `${base}/paint%20Booth.jpg`,

  // Office & branding
  office: `${base}/photo_5951999734052490701_y.jpg`,
  officeDesk: `${base}/photo_5951999734052490702_y.jpg`,
  sign: `${base}/photo_5951999734052490703_y.jpg`,
  organogramBoard: `${base}/photo_5951999734052490700_y.jpg`,

  // Workshop & bays
  liftService: `${base}/photo_5951999734052490730_y.jpg`,
  workshopArea: `${base}/photo_5951999734052490741_y.jpg`,
  pit: `${base}/photo_5951999734052490738_y.jpg`,
  jackStands: `${base}/photo_5951999734052490739_y.jpg`,

  // Tools & equipment
  toolBench: `${base}/photo_5951999734052490727_y.jpg`,
  toolBench2: `${base}/photo_5951999734052490728_y.jpg`,
  compressor: `${base}/photo_5951999734052490726_y.jpg`,

  // Rooms & areas (labeled workshop zones)
  toolsRoom: `${base}/photo_5951999734052490731_y.jpg`,
  spareParts: `${base}/photo_5951999734052490732_y.jpg`,
  electricRoom: `${base}/photo_5951999734052490742_y.jpg`,
  engineRoom: `${base}/photo_5951999734052490743_y.jpg`,

  // Safety & HSE
  safetyLifting: `${base}/photo_5951999734052490704_y.jpg`,
  safetyGrinding: `${base}/photo_5951999734052490705_y.jpg`,
  safetyGas: `${base}/photo_5951999734052490706_y.jpg`,
  firstAid: `${base}/photo_5951999734052490733_y.jpg`,
  wasteBins: `${base}/photo_5951999734052490734_y.jpg`,
} as const;

// Professional photo set (Dec 2026): colour-corrected WebP in /public/afs/team
const team = "/afs/team";
export const photos = {
  preventive: `${team}/preventive-maintenance.webp`,
  repairs: `${team}/corrective-repairs.webp`,
  engine: `${team}/engine-overhaul.webp`,
  diagnostics: `${team}/electrical-diagnostics.webp`,
  bodyPaint: `${team}/body-paint.webp`,
  spareParts: `${team}/spare-parts.webp`,
  serviceBays: `${team}/why-service-bays.webp`,
  heroServices: `${team}/hero-services.webp`,
  heroFacilities: `${team}/hero-facilities.webp`,
  heroClients: `${team}/hero-clients.webp`,
  heroAbout: `${team}/hero-about-tito.webp`,
  generalManager: `${team}/hero-about-tito.webp`,
  facServiceBays: `${team}/fac-service-bays.webp`,
  facPaintBooth: `${team}/fac-paint-booth.webp`,
  facWashBay: `${team}/fac-wash-bay.webp`,
  facCustomerOffice: `${team}/fac-customer-office.webp`,
  facEngineBay: `${team}/fac-engine-bay.webp`,
  facRepairBay: `${team}/fac-repair-bay.webp`,
  facVehicleLift: `${team}/fac-vehicle-lift.webp`,
  roomSpare: `${team}/room-spare.webp`,
  svcRepairs: `${team}/svc-repairs.webp`,
  svcPreventive: `${team}/svc-preventive.webp`,
  svcBodyPaint: `${team}/svc-body-paint.webp`,
  roomTools: `${team}/room-tools.webp`,
  roomEngine: `${team}/room-engine.webp`,
} as const;

export const videos = [
  { src: `${base}/engine-room.mp4`, key: "engine", poster: `${base}/engine-room.jpg` },
  { src: `${base}/ev-diagnostics.mp4`, key: "electric", poster: `${base}/ev-diagnostics.jpg` },
  { src: `${base}/vehicle-lift.mp4`, key: "lift", poster: `${base}/vehicle-lift.jpg` },
  {
    src: `${base}/Body%20work%20and%20painting%20room.mp4`,
    key: "bodypaint",
    poster: `${team}/poster-bodypaint.webp`,
  },
  { src: `${base}/car%20wash.mp4`, key: "carwash", poster: photos.facWashBay },
  { src: `${base}/compressor.mp4`, key: "compressor", poster: media.compressor },
] as const;
