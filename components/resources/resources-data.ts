export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  highlights?: string[];
  image: string;
  imageAlt: string;
  readTime: string;
  tag: string;
};

export type Incoterm = {
  code: string;
  name: string;
  description: string;
  riskTransfer: string;
  sellerResponsibility: string;
  buyerResponsibility: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const resourcePageMeta = {
  eyebrow: "Knowledge Hub",
  title: "Logistics Resources",
  titleAccent: "& Guides",
  description:
    "In-depth guides on customs clearance, export documentation, incoterms, shipping schedules, and trade policy — written to help Indian businesses import and export with confidence.",
  heroImage: "/images/logisticsResources.png",
  heroImageAlt: "Global logistics network with ocean freight, air cargo, and port operations",
};

export const blogPosts: BlogPost[] = [
  {
    slug: "customs-clearance-india",
    title: "Customs Clearance in India: What Exporters & Importers Need to Know",
    excerpt:
      "A complete overview of documentation, duties, inspections, and compliance for clearing cargo at Indian ports and airports.",
    content: [
      "Customs clearance is the process of getting your goods approved by Indian Customs before they can enter or leave the country. Every import and export shipment must pass through this stage — and incomplete paperwork is the number one reason for delays, storage charges, and cargo holds at port.",
      "For exports, you typically need a shipping bill, commercial invoice, packing list, export contract, GST details, and any product-specific certificates. For imports, the bill of entry, bill of lading or airway bill, insurance documents, and import licence (where applicable) must be filed accurately through ICEGATE or a customs broker.",
      "Customs duty is calculated based on the HS code (Harmonised System classification), declared value, and country of origin. Special schemes like Advance Authorisation, EPCG, and SEZ clearances can reduce or eliminate duties for eligible exporters — but only when documentation is filed correctly.",
      "Working with an experienced customs broker saves time and reduces risk. KrossLand manages end-to-end customs clearance — from HS code classification and duty assessment to liaison with customs officers and port authorities — so your cargo moves without surprises.",
    ],
    highlights: [
      "Shipping bill and bill of entry filed through ICEGATE",
      "Accurate HS code classification for correct duty rates",
      "Support for SEZ, Advance Authorisation & EPCG schemes",
      "Pre-clearance review to avoid port delays",
    ],
    image: "/images/blog1.png",
    imageAlt: "Customs clearance and regulatory compliance for international trade",
    readTime: "8 min read",
    tag: "Customs",
  },
  {
    slug: "fcl-vs-lcl",
    title: "FCL vs LCL: Which Ocean Freight Option Is Right for You?",
    excerpt:
      "A detailed comparison of Full Container Load and Less-than-Container Load shipping to help you choose the most cost-effective ocean freight mode.",
    content: [
      "When shipping by sea, you have two main options: FCL (Full Container Load) and LCL (Less than Container Load). The right choice depends on your cargo volume, budget, timeline, and how sensitive your goods are to handling.",
      "FCL means you book an entire container — 20ft or 40ft — exclusively for your cargo. This is ideal when you have 12–28 CBM of goods (depending on container size). FCL offers faster transit because your container is loaded and unloaded independently, lower risk of damage from co-loaded cargo, and better per-unit economics at higher volumes.",
      "LCL is suited for smaller shipments that do not fill a container. Your cargo shares space with other shippers' goods, consolidated at a CFS (Container Freight Station). LCL is more economical for low volumes but adds 3–7 days for consolidation and deconsolidation, and involves more handling points.",
      "As a general rule: choose FCL when shipping more than 15 CBM consistently; choose LCL for smaller, less frequent shipments. KrossLand provides transparent quotes for both modes with full visibility on transit times, CFS charges, and destination delivery costs.",
    ],
    highlights: [
      "FCL: faster transit, exclusive container, best for 15+ CBM",
      "LCL: cost-effective for small volumes, shared container space",
      "20ft and 40ft standard and high-cube options available",
      "Door-to-port and port-to-door coordination included",
    ],
    image: "/images/blog2.png",
    imageAlt: "Full container load ocean freight at a major shipping port",
    readTime: "7 min read",
    tag: "Ocean Freight",
  },
  {
    slug: "export-documentation",
    title: "Export Documentation Guide for Indian Businesses",
    excerpt:
      "Every document an Indian exporter needs — from commercial invoices and packing lists to certificates of origin and shipping bills.",
    content: [
      "Export documentation is the backbone of international trade. Even a single missing or incorrect document can hold up your shipment at port, result in customs penalties, or cause payment delays under LC (Letter of Credit) terms.",
      "The core documents for most exports include: Commercial Invoice (describing goods, value, and parties), Packing List (weights, dimensions, and package count), Shipping Bill (filed with Indian Customs), Bill of Lading or Airway Bill (contract of carriage), and Certificate of Origin (confirming where goods were produced).",
      "Depending on your product and destination, you may also need a Phytosanitary Certificate (agricultural goods), Fumigation Certificate (wooden packaging), APEDA registration (processed foods), or BIS/ISI certification (specific manufactured goods). Destination countries like the USA, EU, and Middle East each have their own import requirements.",
      "KrossLand reviews your documentation before shipment filing, coordinates with CHA (Customs House Agents), and ensures your paperwork aligns with both Indian export regulations and destination country import rules — reducing rejections and rework.",
    ],
    highlights: [
      "Commercial invoice, packing list & shipping bill preparation",
      "Certificate of origin for FTA preferential tariffs",
      "Sector-specific certificates (APEDA, phytosanitary, fumigation)",
      "Pre-shipment document review and compliance check",
    ],
    image: "/images/blog3.png",
    imageAlt: "Air freight export documentation and cargo handling",
    readTime: "9 min read",
    tag: "Exports",
  },
  {
    slug: "trending-agro-exports",
    title: "Trending Agro Exports: Jaggery, Spices & Farm Products",
    excerpt:
      "India's agro export opportunity — how to ship jaggery, spices, rice, pulses, and organic produce to global markets.",
    content: [
      "India is one of the world's largest producers of agricultural commodities, and global demand for Indian agro products has surged in recent years. Jaggery, turmeric, cumin, basmati rice, pulses, and organic produce are among the fastest-growing export categories to the Middle East, Europe, North America, and Southeast Asia.",
      "Exporting agro products requires compliance with strict quality and phytosanitary standards. Most destinations require a Phytosanitary Certificate issued by NPPO (National Plant Protection Organisation), fumigation treatment for wooden packaging (ISPM-15), and proper labelling with batch details, harvest dates, and nutritional information where applicable.",
      "Jaggery exports to the UAE, UK, and USA have grown significantly as health-conscious consumers seek natural sweeteners. Spices from India command premium prices in global markets but require moisture control, proper grading, and food safety certification. Temperature-controlled or ventilated containers may be needed depending on the product.",
      "KrossLand supports agro exporters with compliant documentation, cold chain logistics for perishables, and connections to buyers through our global agent network. Whether you are shipping your first consignment of jaggery or scaling regular spice exports, we make the process straightforward.",
    ],
    highlights: [
      "Jaggery, spices, rice, pulses & organic produce",
      "Phytosanitary certificates and APEDA compliance",
      "Cold chain and ventilated container options",
      "Growing demand in UAE, UK, USA & Southeast Asia",
    ],
    image: "/images/manufacturing-industry.png",
    imageAlt: "Agricultural and food products prepared for global export",
    readTime: "8 min read",
    tag: "Agro Exports",
  },
  {
    slug: "start-export-import",
    title: "How Easy Is It to Start Export & Import in India?",
    excerpt:
      "A step-by-step roadmap from IEC registration and GST setup to booking your first international shipment.",
    content: [
      "Starting an export-import business in India is more accessible than many entrepreneurs think — but success depends on getting the fundamentals right from day one. The process involves registration, compliance setup, finding buyers or suppliers, and partnering with a reliable logistics provider.",
      "Step 1: Obtain an IEC (Import Export Code) from DGFT — this 10-digit code is mandatory for all import and export transactions. Apply online at dgft.gov.in with your PAN, bank details, and business registration documents. Processing typically takes 2–5 working days.",
      "Step 2: Ensure your GST registration covers the HS codes you plan to trade. Open a current account with AD (Authorised Dealer) bank code for foreign exchange transactions. Register on ICEGATE for customs e-filing.",
      "Step 3: Identify your product's HS code, research destination market requirements, and get your first quotation from a freight forwarder. Understanding incoterms (FOB, CIF, EXW) before your first deal prevents costly misunderstandings about who pays freight and insurance.",
      "KrossLand specialises in guiding first-time exporters and importers. From IEC advisory and documentation to carrier booking and customs clearance, we handle the logistics so you can focus on building your trade business.",
    ],
    highlights: [
      "IEC registration via DGFT — mandatory for all trade",
      "GST, AD code bank account & ICEGATE setup",
      "HS code identification and market research",
      "First-shipment handholding from quote to delivery",
    ],
    image: "/images/company.png",
    imageAlt: "KrossLand team supporting new export and import businesses",
    readTime: "10 min read",
    tag: "Getting Started",
  },
  {
    slug: "free-trade-agreements",
    title: "Free Trade Agreements & How They Benefit Indian Exporters",
    excerpt:
      "How FTAs with the UAE, Australia, ASEAN, and other partners reduce duties and give Indian goods a competitive edge abroad.",
    content: [
      "Free Trade Agreements (FTAs) are treaties between countries that reduce or eliminate customs duties on traded goods. For Indian exporters, FTAs can mean the difference between winning and losing an international contract — especially in price-sensitive markets.",
      "India has active or recently signed FTAs with several key partners: the UAE (CEPA), Australia (ECTA), ASEAN nations, South Korea, Japan, and Mauritius, among others. Under these agreements, eligible Indian products can enter partner countries at preferential tariff rates — often 0% duty compared to the standard MFN (Most Favoured Nation) rate.",
      "To claim FTA benefits, exporters must obtain a Certificate of Origin (CoO) from authorised agencies like FIEO, confirming that the goods meet Rules of Origin criteria — typically requiring minimum local value addition or processing in India.",
      "Many exporters leave money on the table by not claiming FTA benefits simply because they are unaware of applicable agreements or lack the right documentation. KrossLand helps identify which FTAs apply to your product and destination, and ensures your CoO and shipping documents are prepared correctly.",
    ],
    highlights: [
      "UAE CEPA, Australia ECTA, ASEAN & more",
      "Preferential tariffs — often 0% duty at destination",
      "Certificate of Origin required for FTA claims",
      "Rules of Origin compliance guidance",
    ],
    image: "/images/ocean-freight.png",
    imageAlt: "Global trade process and free trade agreement corridors",
    readTime: "8 min read",
    tag: "Trade Policy",
  },
  {
    slug: "government-export-benefits",
    title: "Government Schemes & Benefits for Indian Exporters",
    excerpt:
      "RoDTEP, duty drawback, export promotion capital goods scheme, and other incentives that improve your export margins.",
    content: [
      "The Government of India offers multiple schemes to make Indian exports globally competitive. Understanding and claiming these benefits can significantly improve your profit margins — but each scheme has specific eligibility criteria and documentation requirements.",
      "RoDTEP (Remission of Duties and Taxes on Exported Products) replaced the earlier MEIS scheme. It refunds embedded central, state, and local duties that are not otherwise neutralised. Rates vary by HS code and are notified by DGFT. RoDTEP scrips are transferable and can be used to pay customs duties on imports.",
      "Duty Drawback allows exporters to claim a refund of customs duties paid on imported inputs used in manufacturing exported goods. The Drawback Schedule lists rates by product. Advance Authorisation and EPCG (Export Promotion Capital Goods) schemes allow duty-free import of inputs and capital machinery against export obligations.",
      "KrossLand advises exporters on which schemes apply to their products, helps maintain the records needed for claims, and coordinates with DGFT and customs authorities to ensure you receive every benefit you are entitled to.",
    ],
    highlights: [
      "RoDTEP — remission of embedded duties on exports",
      "Duty Drawback on imported inputs used in exports",
      "Advance Authorisation & EPCG for duty-free imports",
      "DGFT compliance and scrip utilisation support",
    ],
    image: "/images/warehousing.png",
    imageAlt: "Warehousing and export distribution supported by government trade schemes",
    readTime: "9 min read",
    tag: "Policy",
  },
];

export const incotermsIntro = {
  title: "What Are Incoterms?",
  description:
    "Incoterms (International Commercial Terms) are globally recognised rules published by the International Chamber of Commerce (ICC) that define the responsibilities of buyers and sellers in international trade. They clarify who pays for transport, insurance, customs duties, and at what point risk transfers from seller to buyer. Incoterms 2020 is the current version, consisting of 11 terms across all transport modes and sea/inland waterway-specific rules.",
  image: "/images/intercomes2.png",
  imageAlt: "International commercial terms and global trade agreements",
};

export const incotermsReferenceImage = {
  src: "/images/intercomes.png",
  imageAlt: "Incoterms reference guide for international shipping contracts",
};

export const incoterms: Incoterm[] = [
  {
    code: "EXW",
    name: "Ex Works",
    description:
      "The seller makes goods available at their premises. The buyer bears all costs, risks, and responsibilities from collection onward, including export clearance.",
    riskTransfer: "At seller's premises",
    sellerResponsibility: "Make goods available at named place",
    buyerResponsibility: "All transport, insurance, export & import clearance",
  },
  {
    code: "FCA",
    name: "Free Carrier",
    description:
      "The seller delivers goods to a carrier or person nominated by the buyer at a named place. Suitable for all transport modes including multimodal.",
    riskTransfer: "When handed to carrier",
    sellerResponsibility: "Deliver to carrier at named place, export clearance",
    buyerResponsibility: "Main carriage, insurance, import clearance",
  },
  {
    code: "CPT",
    name: "Carriage Paid To",
    description:
      "The seller pays freight to the named destination. Risk transfers to the buyer when goods are handed to the first carrier — before the main transit begins.",
    riskTransfer: "First carrier",
    sellerResponsibility: "Pay freight to destination, export clearance",
    buyerResponsibility: "Risk from first carrier, insurance, import clearance",
  },
  {
    code: "CIP",
    name: "Carriage & Insurance Paid",
    description:
      "Like CPT, but the seller must also provide minimum insurance coverage for the goods during main carriage. Common for high-value shipments.",
    riskTransfer: "First carrier",
    sellerResponsibility: "Freight + minimum insurance to destination",
    buyerResponsibility: "Risk from first carrier, import clearance",
  },
  {
    code: "DAP",
    name: "Delivered at Place",
    description:
      "The seller delivers goods ready for unloading at the named destination. The buyer is responsible for import clearance and any import duties.",
    riskTransfer: "Named destination",
    sellerResponsibility: "All transport to destination place",
    buyerResponsibility: "Import clearance, unloading, duties & taxes",
  },
  {
    code: "DPU",
    name: "Delivered at Place Unloaded",
    description:
      "The seller delivers and unloads goods at the named place of destination. The only incoterm requiring the seller to handle unloading at destination.",
    riskTransfer: "After unloading at destination",
    sellerResponsibility: "Transport and unloading at named place",
    buyerResponsibility: "Import clearance, duties & taxes",
  },
  {
    code: "DDP",
    name: "Delivered Duty Paid",
    description:
      "The seller delivers goods to the buyer cleared for import, paying all duties and taxes. Maximum obligation on the seller — common for established trade relationships.",
    riskTransfer: "Buyer's premises / named place",
    sellerResponsibility: "Everything including import duties and taxes",
    buyerResponsibility: "Receive goods at destination",
  },
  {
    code: "FAS",
    name: "Free Alongside Ship",
    description:
      "The seller places goods alongside the vessel at the named port of shipment. Used mainly for bulk or break-bulk cargo at port. Buyer loads the vessel.",
    riskTransfer: "Alongside ship at port",
    sellerResponsibility: "Deliver alongside vessel, export clearance",
    buyerResponsibility: "Loading, freight, insurance, import clearance",
  },
  {
    code: "FOB",
    name: "Free on Board",
    description:
      "The seller loads goods on board the vessel at the named port. Risk transfers once goods are on board. One of the most commonly used terms in Indian export contracts.",
    riskTransfer: "On board vessel",
    sellerResponsibility: "Load on vessel, export clearance",
    buyerResponsibility: "Freight, insurance, import clearance",
  },
  {
    code: "CFR",
    name: "Cost & Freight",
    description:
      "The seller pays freight to the destination port. Risk transfers when goods are on board the ship at origin — buyer bears risk during ocean transit.",
    riskTransfer: "On board vessel at origin",
    sellerResponsibility: "Freight to destination port, export clearance",
    buyerResponsibility: "Risk during voyage, insurance, import clearance",
  },
  {
    code: "CIF",
    name: "Cost, Insurance & Freight",
    description:
      "Like CFR, but the seller also provides minimum marine insurance. Very common in Indian export contracts, especially for CIF destination ports in the Middle East and Africa.",
    riskTransfer: "On board vessel at origin",
    sellerResponsibility: "Freight + minimum marine insurance to destination port",
    buyerResponsibility: "Risk during voyage (covered by seller's insurance), import clearance",
  },
];

export const shippingSchedulesInfo = {
  title: "Shipping Schedules",
  description:
    "Ocean and air carrier schedules change weekly based on port rotations, vessel availability, blank sailings, and seasonal demand. Accurate, up-to-date schedule information is essential for production planning, inventory management, and meeting customer delivery commitments.",
  content: [
    "Major shipping lines — MSC, Maersk, CMA CGM, Hapag-Lloyd, and others — publish weekly sailing schedules for key trade lanes from Indian ports including Nhava Sheva (JNPT), Mundra, Chennai, Kolkata, and Cochin. Each service loop covers specific ports with fixed transit times.",
    "Typical ocean transit times from India: Middle East (Jebel Ali, Dammam) 7–14 days, East Africa 14–21 days, Europe (Rotterdam, Hamburg) 25–35 days, US East Coast 30–40 days, US West Coast 18–25 days, Southeast Asia 7–12 days, and Australia 18–25 days. These are port-to-port estimates and vary by service and season.",
    "Air freight operates on daily or near-daily schedules on major routes from Mumbai, Delhi, Chennai, and Bangalore. Air is ideal for urgent, high-value, or perishable cargo with cut-off times typically 24–48 hours before departure.",
    "KrossLand monitors carrier schedules across trade lanes and books space aligned to your cargo readiness date. We advise on the best sailing or flight option balancing cost, transit time, and reliability — and proactively notify you of schedule changes or blank sailings that could affect your shipment.",
  ],
  points: [
    "Weekly sailings from JNPT, Mundra, Chennai & Cochin",
    "Middle East 7–14 days | Europe 25–35 days | USA 30–40 days",
    "Daily air freight on major international routes",
    "Proactive alerts for blank sailings and schedule changes",
  ],
  image: "/images/road.png",
  imageAlt: "Road and multimodal freight connecting to port shipping schedules",
};

export const faqItems: FaqItem[] = [
  {
    question: "What documents are required for export from India?",
    answer:
      "Core export documents include a commercial invoice, packing list, shipping bill (filed on ICEGATE), bill of lading or airway bill, and IEC copy. Depending on the product, you may also need a certificate of origin, APEDA certificate, phytosanitary certificate, fumigation certificate, or BIS certification. Requirements vary by commodity and destination country — our team reviews your specific shipment and provides a tailored checklist.",
  },
  {
    question: "How long does customs clearance take in India?",
    answer:
      "With complete and accurate documentation, export customs clearance typically takes 1–2 working days at major ports like JNPT and Mundra. Import clearance can take 2–4 working days. Delays occur when paperwork is incomplete, HS codes are incorrect, or shipments are flagged for physical examination. KrossLand pre-reviews all documents before filing to minimise clearance time.",
  },
  {
    question: "What is the difference between FCL and LCL?",
    answer:
      "FCL (Full Container Load) means you book an entire container for your cargo — ideal for volumes above 15 CBM with faster transit and lower damage risk. LCL (Less than Container Load) means your goods share container space with other shipments — economical for smaller volumes but with additional consolidation time. We provide quotes for both and recommend the best option based on your cargo size, budget, and timeline.",
  },
  {
    question: "Which incoterm is best for a first-time exporter?",
    answer:
      "Many first-time Indian exporters use FOB (Free on Board) for ocean shipments, where the seller's responsibility ends when goods are loaded on the vessel. CIF (Cost, Insurance & Freight) is also popular when buyers want the seller to arrange freight and insurance. The best incoterm depends on your buyer's preference, your ability to arrange freight, and who should bear risk during transit. We advise on the right incoterm for every deal.",
  },
  {
    question: "Can KrossLand handle door-to-door shipments?",
    answer:
      "Yes. We coordinate the complete shipment cycle — pickup from your factory or warehouse, export customs clearance, international freight (ocean, air, or road), import clearance at destination, and final delivery to your buyer's door. Our 300+ global agent partners enable door-to-door service across 150+ countries.",
  },
  {
    question: "How do I get an export freight quote?",
    answer:
      "Share your cargo details — commodity, weight, dimensions (L×W×H), number of packages, origin city, destination country/port, preferred incoterm, and expected shipping date — via our contact form, email, or WhatsApp. We respond with a detailed quote within 2 business hours, including freight cost, local charges, and estimated transit time.",
  },
  {
    question: "What is RoDTEP and how do I claim it?",
    answer:
      "RoDTEP (Remission of Duties and Taxes on Exported Products) is a government scheme that refunds embedded central, state, and local duties on exported goods. Rates are notified per HS code by DGFT. To claim, exporters file shipping bills with the correct RoDTEP flag and receive transferable scrips. KrossLand helps ensure your shipping bills are filed correctly to capture eligible RoDTEP benefits.",
  },
  {
    question: "Do you handle specialised cargo like perishables or hazardous goods?",
    answer:
      "Yes. We handle temperature-controlled (reefer) shipments for perishables and pharmaceuticals, DG-certified hazardous cargo with proper MSDS documentation, oversized project cargo, and high-value goods with enhanced insurance. Each cargo type has specific packaging, documentation, and carrier requirements — our team manages all of it.",
  },
];
