export type ClientLogo = { name: string; logo?: string };

// Full client roster shown in the Clients marquee. Real logos are used where
// available; the rest fall back to a styled wordmark tile.
export const CLIENTS: ClientLogo[] = [
  { name: "UNDP", logo: "/logos/undp.svg" },
  { name: "UNICEF", logo: "/logos/unicef.svg" },
  { name: "WHO", logo: "/logos/who.svg" },
  { name: "FAO", logo: "/logos/fao.svg" },
  { name: "WFP", logo: "/logos/wfp.svg" },
  { name: "ILO", logo: "/logos/ilo.png" },
  { name: "UN-AIDS", logo: "/logos/unaids.svg" },
  { name: "UN/ECA", logo: "/logos/uneca.svg" },
  { name: "UNOAU", logo: "/logos/un.svg" },
  { name: "Canada Embassy", logo: "/logos/canada.svg" },
  { name: "Concern Ethiopia" },
  { name: "ACF", logo: "/logos/acf.svg" },
  { name: "ACDI/VOCA" },
  { name: "DFID" },
  { name: "SC Canada", logo: "/logos/savechildren.svg" },
  { name: "Africa Insurance" },
  { name: "Nyala Insurance" },
  { name: "Oromia Insurance" },
  { name: "United Insurance" },
  { name: "Nib Insurance" },
];

// Vehicle makes AFS is equipped to service (incl. EV makes: BYD, Geely, Tesla, Chery, Dongfeng) — shown in the home
// "Makes We Service" auto-scrolling band. Logos live in /public/logos/brands.
export const SERVICE_BRANDS: ClientLogo[] = [
  { name: "Toyota", logo: "/logos/brands/toyota.png" },
  { name: "BYD", logo: "/logos/brands/byd.svg" },
  { name: "Nissan", logo: "/logos/brands/nissan.png" },
  { name: "Land Rover", logo: "/logos/brands/land-rover.png" },
  { name: "Isuzu", logo: "/logos/brands/isuzu.png" },
  { name: "Geely", logo: "/logos/brands/geely.svg" },
  { name: "Mitsubishi", logo: "/logos/brands/mitsubishi.png" },
  { name: "Hyundai", logo: "/logos/brands/hyundai.png" },
  { name: "Ford", logo: "/logos/brands/ford.png" },
  { name: "Tesla", logo: "/logos/brands/tesla.svg" },
  { name: "Mercedes-Benz", logo: "/logos/brands/mercedes-benz.png" },
  { name: "Volkswagen", logo: "/logos/brands/volkswagen.png" },
  { name: "Suzuki", logo: "/logos/brands/suzuki.png" },
  { name: "Kia", logo: "/logos/brands/kia.png" },
  { name: "Chery", logo: "/logos/brands/chery.svg" },
  { name: "Renault", logo: "/logos/brands/renault.png" },
  { name: "Hino", logo: "/logos/brands/hino.png" },
  { name: "Scania", logo: "/logos/brands/scania.png" },
  { name: "Dongfeng", logo: "/logos/brands/dongfeng.svg" },
  { name: "Volvo", logo: "/logos/brands/volvo.png" },
  { name: "Peugeot", logo: "/logos/brands/peugeot.png" },
];

// Curated, high-recognition logos for the home hero "Trusted By" band.
export const TRUSTED_LOGOS: ClientLogo[] = [
  { name: "United Nations", logo: "/logos/un.svg" },
  { name: "UNDP", logo: "/logos/undp.svg" },
  { name: "UNICEF", logo: "/logos/unicef.svg" },
  { name: "WHO", logo: "/logos/who.svg" },
  { name: "WFP", logo: "/logos/wfp.svg" },
  { name: "FAO", logo: "/logos/fao.svg" },
  { name: "ILO", logo: "/logos/ilo.png" },
  { name: "Save the Children", logo: "/logos/savechildren.svg" },
  { name: "Canada", logo: "/logos/canada.svg" },
];
