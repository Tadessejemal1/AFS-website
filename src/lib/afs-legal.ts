export type LegalDocument = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  summary: string;
  document: string;
};

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    id: "business-license-addis",
    title: "Business License",
    issuer: "Addis Ababa City Administration Trade Bureau",
    date: "Renewed 2018",
    summary:
      "License for multi-purpose vehicle and parts maintenance. TIN 0000009725 · License No. 14/666/870542/2006 · Nefas Silk-Lafto, Woreda 08.",
    document: "/legal/business-license-addis.png",
  },
  {
    id: "commercial-registration",
    title: "Commercial Registration Certificate",
    issuer: "Ministry of Trade and Regional Integration",
    date: "First registered 2006",
    summary:
      "Federal commercial registration for Automotive Fleet Services International PLC. Principal Registration No. NL/AA/2/0005448/2006.",
    document: "/legal/commercial-registration.png",
  },
  {
    id: "business-license-federal",
    title: "Federal Business License",
    issuer: "Ministry of Trade and Regional Integration",
    date: "Issued 8/10/2018",
    summary:
      "License covering vehicle, body/trailer and spare-parts import. License No. MT/AA/14/666/50420864/2018.",
    document: "/legal/business-license-federal.png",
  },
  {
    id: "tin-certificate",
    title: "Taxpayer Registration Certificate",
    issuer: "Ethiopian Revenues and Customs Authority",
    date: "24 May 2011",
    summary:
      "TIN 0000009725 for road transportation of goods, vehicle repair and maintenance, and wholesale of durable goods.",
    document: "/legal/tin-certificate.png",
  },
  {
    id: "vehicle-licensing",
    title: "Driver & Vehicle Licensing Certificate",
    issuer: "Addis Ababa Driver & Vehicle Licensing & Control Authority — N/S Lafto",
    date: "17/10/2018",
    summary:
      "Workshop / vehicle licensing certificate issued by the Nefas Silk Lafto branch office.",
    document: "/legal/vehicle-licensing-authority.png",
  },
];

export const AWARD_DOCUMENTS: LegalDocument[] = [
  {
    id: "addis-city-admin",
    title: "Addis Ababa City Administration Certificate",
    issuer: "Addis Ababa City Administration",
    date: "2008 E.C.",
    summary:
      "Official recognition certificate issued to AFS by Addis Ababa City Administration.",
    document: "/awards/addis-ababa-city-administration.jpg",
  },
  {
    id: "appreciation-garage",
    title: "Certificate of Appreciation — AFS Garage",
    issuer: "Nefas Silk Lafto Sub-City, Woreda 08 Peace & Security Office",
    date: "Official recognition",
    summary:
      "የምስጋና የምስክር ወረቀት presented to AFS Garage for cooperation and service to the local community.",
    document: "/awards/appreciation-afs-garage.jpg",
  },
  {
    id: "appreciation-plc",
    title: "Certificate of Appreciation — AFS PLC",
    issuer: "Nefas Silk Lafto Sub-City Peace & Security Office",
    date: "Official recognition",
    summary:
      "Certificate of appreciation awarded to AFS PLC by Nefas Silk Lafto Sub-City authorities.",
    document: "/awards/appreciation-afs-plc.jpg",
  },
  {
    id: "abyssinia-honor",
    title: "Higher Honor Industry Award",
    issuer: "Abyssinia Industry Award",
    date: "24/10/2016 E.C.",
    summary:
      "Awarded to AFS International PLC based on company longevity, milestone, reputation, innovation, branding, CSR and digitalization. Ref. 28/04-07/1,244/AIA.",
    document: "/awards/abyssinia-higher-honor-2016.jpg",
  },
  {
    id: "grand-african",
    title: "Successful Organization & Best Leadership Higher Honor Award",
    issuer: "Grand African Organizational & Leadership Award",
    date: "16/09/2017 E.C.",
    summary:
      "Awarded to AFS International with a score of 935/1,000 for longevity, reputation, innovation, branding, leadership excellence, CSR and digitalization.",
    document: "/awards/grand-african-leadership-award.jpg",
  },
  {
    id: "abyssinia-letter",
    title: "Abyssinia Industry Award Letter",
    issuer: "Abyssinia Industry Award",
    date: "24/10/2016 E.C.",
    summary:
      "Formal award notification to AFS International PLC for the Higher Honor Industry Award, signed by Dr. Hailegiorgis Biramo.",
    document: "/awards/abyssinia-higher-honor-letter.jpg",
  },
  {
    id: "toyota-body",
    title: "Toyota Body Technician",
    issuer: "Toyota Motor Corporation & MOENCO Ethiopia",
    date: "TEAM 21",
    summary:
      "Certifies Zelalem Lemi has attained a satisfactory level of achievement as a Toyota Body Technician.",
    document: "/awards/toyota-body-technician.png",
  },
  {
    id: "toyota-technician",
    title: "Toyota Technician",
    issuer: "Toyota Motor Corporation & MOENCO Ethiopia Ltd.",
    date: "TEAM 21",
    summary:
      "Certifies Zelalem Lemi Tulu has attained a satisfactory level of achievement as a Toyota Technician.",
    document: "/awards/toyota-technician.png",
  },
  {
    id: "toyota-pro",
    title: "Toyota Pro Technician",
    issuer: "Toyota Motor Corporation & MOENCO Ethiopia S.C.",
    date: "TEAM 21",
    summary:
      "Certifies Zelalem Lemi has attained a satisfactory level of achievement as a Pro Technician.",
    document: "/awards/toyota-pro-technician.png",
  },
];
