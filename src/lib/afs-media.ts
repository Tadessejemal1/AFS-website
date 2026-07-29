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

export const videos = [
  { src: `${base}/engine.mp4`, key: "engine", poster: media.engineRoom },
  { src: `${base}/Body%20work%20and%20painting%20room.mp4`, key: "bodypaint", poster: media.workshopArea },
  { src: `${base}/electric%20room.mp4`, key: "electric", poster: media.electricRoom },
  { src: `${base}/car%20wash.mp4`, key: "carwash", poster: media.liftService },
  { src: `${base}/compressor.mp4`, key: "compressor", poster: media.compressor },
] as const;
