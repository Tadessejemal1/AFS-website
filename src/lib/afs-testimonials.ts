export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  org: string;
  date: string;
  document: string;
  logo?: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "undp",
    quote:
      "UNDP is currently using AFS International PLC for servicing and maintenance of its fleet of vehicles.",
    name: "Assefa Gebrehiwot",
    role: "Procurement Specialist",
    org: "UNDP Ethiopia",
    date: "2016",
    document: "/testimonials/undp.png",
    logo: "/logos/undp.svg",
  },
  {
    id: "fao",
    quote:
      "AFS International displayed good ability in identifying and solving technical problems of our vehicles. Overall performance is satisfactory. Our recommendation to any organization considering their service of vehicles repair and maintenance is positive.",
    name: "FAO Ethiopia",
    role: "Mission Representative",
    org: "Food & Agriculture Organization (FAO)",
    date: "September 2010",
    document: "/testimonials/fao.png",
    logo: "/logos/fao.svg",
  },
  {
    id: "save-the-children",
    quote:
      "We have found AFS workshop reliable in providing a quality maintenance service up to the required level and recommend them for the reliable quality of services rendered.",
    name: "Ashenafi G/Medhin",
    role: "Head of Supply Chain",
    org: "Save the Children International–Ethiopia",
    date: "November 2016",
    document: "/testimonials/save-the-children.png",
    logo: "/logos/savechildren.svg",
  },
  {
    id: "pact",
    quote:
      "AFS garage has well qualified workmanship, equipped all the required machineries and tools, well established and organized work shop and has standard service delivery protocol.",
    name: "Selamsew Tesfaye",
    role: "Admin & HR Manager",
    org: "Pact Ethiopia",
    date: "December 2016",
    document: "/testimonials/pact.png",
  },
  {
    id: "marie-stopes",
    quote:
      "AFS Garage has well qualified training service provider and is equipped with all the required machineries and tools, well established and organized work shop and has standard service delivery protocol.",
    name: "Akalu Zemene",
    role: "Director of Operations",
    org: "Marie Stopes International Ethiopia",
    date: "September 2017",
    document: "/testimonials/marie-stopes.png",
  },
  {
    id: "carter-center",
    quote:
      "The company has proven to be flexible, reliable, and cooperative service provider for our duties.",
    name: "Solomon Berhanu",
    role: "Logistics Manager",
    org: "The Carter Center Ethiopia",
    date: "October 2022",
    document: "/testimonials/carter-center.png",
  },
  {
    id: "icipe",
    quote:
      "AFS International Plc has been providing vehicle maintenance and repair service for icipe Ethiopia Country Office since 2019.",
    name: "Nebiyu Solomon",
    role: "Programme & Administration Manager",
    org: "icipe — Ethiopia Country Office",
    date: "October 2022",
    document: "/testimonials/icipe.png",
  },
];
