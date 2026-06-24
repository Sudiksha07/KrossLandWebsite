import {
  Car,
  Container,
  Cpu,
  Factory,
  FileCheck,
  Globe,
  HeartPulse,
  ClipboardList,
  Package,
  Plane,
  Shield,
  Ship,
  ShoppingBag,
  Timer,
  Truck,
  Warehouse,
  MapPin,
  Navigation,
  Construction,
  HardHat,
  Send,
  type LucideIcon,
} from "lucide-react";

export type ServiceFeature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type ServiceProcessStep = {
  step: string;
  title: string;
  icon: LucideIcon;
};

export type ServiceIndustry = {
  label: string;
  icon: LucideIcon;
};

export type ServiceDetailData = {
  slug: string;
  badgeLabel: string;
  badgeIcon: LucideIcon;
  title: string;
  titleHighlight: string;
  description: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  features: ServiceFeature[];
  processCard: {
    title: string;
    subtitle: string;
    description: string;
  };
  processSteps: ServiceProcessStep[];
};

export const sharedIndustries: ServiceIndustry[] = [
  { label: "Manufacturing", icon: Factory },
  { label: "Retail & E-commerce", icon: ShoppingBag },
  { label: "Automotive", icon: Car },
  { label: "Healthcare", icon: HeartPulse },
  { label: "FMCG", icon: Package },
  { label: "Electronics", icon: Cpu },
];

export const oceanFreightDetail: ServiceDetailData = {
  slug: "ocean-freight",
  badgeLabel: "Ocean Freight",
  badgeIcon: Ship,
  title: "Ocean Freight That Powers",
  titleHighlight: "Global Connections",
  description:
    "Reliable, cost-effective ocean freight solutions connecting your business to markets worldwide. From full container loads to consolidated shipments, we handle every detail with precision and care.",
  image: {
    src: "/images/ocean-freight.png",
    alt: "Container ship at sea with port crane operations",
    width: 1536,
    height: 1024,
  },
  features: [
    {
      icon: Globe,
      title: "Extensive Global Reach",
      description: "Strong network across major ports worldwide.",
    },
    {
      icon: Container,
      title: "Flexible Solutions",
      description: "FCL or LCL — tailored to your cargo and budget.",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Advanced tracking, marine insurance and 24/7 support.",
    },
  ],
  processCard: {
    title: "Seamless Shipping From Port to Port",
    subtitle: "End-to-end process from origin to destination.",
    description:
      "From booking and port handling to customs clearance and final delivery, we coordinate every leg with precision and care.",
  },
  processSteps: [
    { step: "01", title: "Book & Plan", icon: Ship },
    { step: "02", title: "Port Handling", icon: Warehouse },
    { step: "03", title: "Ocean Transit", icon: Ship },
    { step: "04", title: "Final Delivery", icon: Package },
  ],
};

export const airFreightDetail: ServiceDetailData = {
  slug: "air-freight",
  badgeLabel: "Air Freight",
  badgeIcon: Plane,
  title: "Air Freight Solutions That Keep Your",
  titleHighlight: "Business Moving",
  description:
    "Fast, secure, and reliable air freight services for time-sensitive shipments worldwide. From express cargo to consolidated air solutions, we ensure your goods arrive on schedule.",
  image: {
    src: "/images/air-frieght.png",
    alt: "Cargo plane being loaded at an airport during sunset",
    width: 1536,
    height: 1024,
  },
  features: [
    {
      icon: Globe,
      title: "Global Coverage",
      description: "Wide network of airline partners across major hubs worldwide.",
    },
    {
      icon: Timer,
      title: "Speed & Reliability",
      description: "Priority handling and optimized routes for faster transit times.",
    },
    {
      icon: Shield,
      title: "Secure Handling",
      description: "Advanced security measures and full chain-of-custody tracking.",
    },
  ],
  processCard: {
    title: "Fast. Reliable. Global Air Freight Services",
    subtitle: "End-to-end air cargo from origin to destination.",
    description:
      "From booking and pick-up to customs clearance and final delivery, we manage every stage with speed, security, and complete visibility.",
  },
  processSteps: [
    { step: "01", title: "Book & Plan", icon: Plane },
    { step: "02", title: "Pick-up & Handling", icon: Truck },
    { step: "03", title: "Customs & Security", icon: FileCheck },
    { step: "04", title: "Fast Delivery", icon: Package },
  ],
};

export const roadTransportDetail: ServiceDetailData = {
  slug: "road-transport",
  badgeLabel: "Road Transport",
  badgeIcon: Truck,
  title: "Road Transport Solutions That Drive",
  titleHighlight: "Your Business Forward",
  description:
    "Reliable cross-border trucking and last-mile delivery across major trade corridors. From full truckloads to scheduled distribution, we keep your cargo moving safely and on time.",
  image: {
    src: "/images/road.png",
    alt: "Semi-truck with shipping container on a highway at sunset",
    width: 1536,
    height: 1024,
  },
  features: [
    {
      icon: MapPin,
      title: "Regional & Cross-Border",
      description: "Extensive road network connecting key cities and border crossings.",
    },
    {
      icon: Navigation,
      title: "Live GPS Tracking",
      description: "Real-time fleet visibility with live ETA updates and proof of delivery.",
    },
    {
      icon: Shield,
      title: "Secure Cargo Handling",
      description: "Protected transit with monitored loading, sealing, and handover.",
    },
  ],
  processCard: {
    title: "Efficient. Reliable. End-to-End Road Freight",
    subtitle: "Complete road logistics from pick-up to final delivery.",
    description:
      "From route planning and pick-up to cross-border transit and last-mile drop-off, we manage every mile with precision and full visibility.",
  },
  processSteps: [
    { step: "01", title: "Book & Plan", icon: Truck },
    { step: "02", title: "Pick-up & Loading", icon: Warehouse },
    { step: "03", title: "Road Transit", icon: Navigation },
    { step: "04", title: "Final Delivery", icon: Package },
  ],
};

export const warehousingDetail: ServiceDetailData = {
  slug: "warehousing",
  badgeLabel: "Warehousing",
  badgeIcon: Warehouse,
  title: "Warehousing Solutions That Optimize",
  titleHighlight: "Your Supply Chain",
  description:
    "Secure bonded and non-bonded storage with full inventory management, pick & pack, and order fulfilment. We help you store, manage, and dispatch goods with speed and accuracy.",
  image: {
    src: "/images/warehousing.png",
    alt: "Modern warehouse with racking, forklifts, and inventory operations",
    width: 1536,
    height: 1024,
  },
  features: [
    {
      icon: Warehouse,
      title: "Secure Storage",
      description: "Bonded and non-bonded facilities with 24/7 monitoring and access control.",
    },
    {
      icon: ClipboardList,
      title: "Inventory Management",
      description: "Real-time stock visibility, cycle counts, and accurate reporting.",
    },
    {
      icon: Package,
      title: "Pick & Pack Fulfilment",
      description: "Efficient order processing, labelling, and dispatch for faster delivery.",
    },
  ],
  processCard: {
    title: "Smart. Secure. End-to-End Warehousing",
    subtitle: "Complete storage and fulfilment from intake to dispatch.",
    description:
      "From goods receipt and inventory control to order picking and final dispatch, we manage your warehouse operations with precision and full visibility.",
  },
  processSteps: [
    { step: "01", title: "Receive & Store", icon: Package },
    { step: "02", title: "Inventory Control", icon: ClipboardList },
    { step: "03", title: "Pick & Pack", icon: Warehouse },
    { step: "04", title: "Dispatch", icon: Truck },
  ],
};

export const customsClearanceDetail: ServiceDetailData = {
  slug: "customs-clearance",
  badgeLabel: "Customs Clearance",
  badgeIcon: FileCheck,
  title: "Customs Clearance That Simplifies",
  titleHighlight: "Global Trade Compliance",
  description:
    "Expert import and export documentation, duty management, and regulatory compliance across major trade routes. We navigate customs procedures so your shipments clear faster.",
  image: {
    src: "/images/custom.png",
    alt: "Customs officer processing shipping container clearance at a port terminal",
    width: 1536,
    height: 1024,
  },
  features: [
    {
      icon: FileCheck,
      title: "Import & Export Docs",
      description: "Accurate preparation and submission of all required customs paperwork.",
    },
    {
      icon: Globe,
      title: "Duty & Tariff Management",
      description: "Expert classification and duty optimization across global trade lanes.",
    },
    {
      icon: Shield,
      title: "Regulatory Compliance",
      description: "Full adherence to customs regulations, inspections, and security protocols.",
    },
  ],
  processCard: {
    title: "Fast. Compliant. Hassle-Free Clearance",
    subtitle: "End-to-end customs processing for smooth border crossings.",
    description:
      "From document review and customs filing to inspection coordination and cargo release, we handle every step to keep your shipments moving.",
  },
  processSteps: [
    { step: "01", title: "Document Review", icon: FileCheck },
    { step: "02", title: "Customs Filing", icon: ClipboardList },
    { step: "03", title: "Inspection", icon: Shield },
    { step: "04", title: "Release & Delivery", icon: Package },
  ],
};

export const projectHandlingDetail: ServiceDetailData = {
  slug: "project-handling",
  badgeLabel: "Project Handling",
  badgeIcon: Construction,
  title: "Project Handling Solutions Built for",
  titleHighlight: "Heavy & Complex Cargo",
  description:
    "Specialized logistics for oversized, heavy, and high-value project cargo. From route surveys and engineering to crane lifts and on-site delivery, we manage complex moves with precision.",
  image: {
    src: "/images/project-handling.png",
    alt: "Heavy industrial equipment being loaded from ship to trailer at a port",
    width: 1024,
    height: 682,
  },
  features: [
    {
      icon: Construction,
      title: "Heavy Lift & Rigging",
      description: "Expert handling of oversized and heavy cargo with specialized equipment.",
    },
    {
      icon: HardHat,
      title: "Route & Site Planning",
      description: "Detailed surveys, permits, and engineering for safe project execution.",
    },
    {
      icon: Shield,
      title: "End-to-End Management",
      description: "Dedicated project teams overseeing every phase from planning to install.",
    },
  ],
  processCard: {
    title: "Precision. Power. Project Cargo Expertise",
    subtitle: "Complete project logistics from planning to final placement.",
    description:
      "From engineering and mobilization to on-site execution and delivery, we coordinate complex project moves with safety, precision, and full visibility.",
  },
  processSteps: [
    { step: "01", title: "Plan & Engineer", icon: ClipboardList },
    { step: "02", title: "Mobilize Equipment", icon: Construction },
    { step: "03", title: "Execute & Monitor", icon: HardHat },
    { step: "04", title: "Deliver & Install", icon: Package },
  ],
};

export const internationalCourierDetail: ServiceDetailData = {
  slug: "international-courier",
  badgeLabel: "International Courier",
  badgeIcon: Send,
  title: "International Courier Services That Connect",
  titleHighlight: "The World",
  description:
    "Fast, reliable door-to-door courier services for documents and parcels worldwide. Express and standard options with real-time tracking and customs support built in.",
  image: {
    src: "/images/international-courier.png",
    alt: "KrossLand international courier operations with van, plane, and sorting facility",
    width: 1024,
    height: 682,
  },
  features: [
    {
      icon: Globe,
      title: "Worldwide Delivery",
      description: "Global courier network reaching major cities and remote destinations.",
    },
    {
      icon: Timer,
      title: "Express & Standard",
      description: "Flexible service levels to match your timeline and budget.",
    },
    {
      icon: MapPin,
      title: "Door-to-Door Tracking",
      description: "Real-time tracking from pick-up through customs to final delivery.",
    },
  ],
  processCard: {
    title: "Fast. Reliable. Worldwide Courier Services",
    subtitle: "End-to-end international parcel and document delivery.",
    description:
      "From booking and pick-up to international transit and doorstep delivery, we keep your shipments moving with speed and full visibility.",
  },
  processSteps: [
    { step: "01", title: "Book Shipment", icon: Send },
    { step: "02", title: "Pick-up & Sorting", icon: Package },
    { step: "03", title: "International Transit", icon: Plane },
    { step: "04", title: "Final Delivery", icon: Truck },
  ],
};

export const serviceDetailMap: Record<string, ServiceDetailData> = {
  "ocean-freight": oceanFreightDetail,
  "air-freight": airFreightDetail,
  "road-transport": roadTransportDetail,
  warehousing: warehousingDetail,
  "customs-clearance": customsClearanceDetail,
  "project-handling": projectHandlingDetail,
  "international-courier": internationalCourierDetail,
};
