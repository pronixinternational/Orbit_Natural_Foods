export interface OfficeContactInfo {
  balliaTitle: string;
  balliaAddress: string;
  balliaMapsUrl: string;
  mumbaiTitle: string;
  mumbaiAddress: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  whatsappQrPath: string;
  telegramDisplay: string;
  telegramUrl: string;
  telegramQrPath: string;
  email: string;
}

export const ORBIT_CONTACT_INFO: OfficeContactInfo = {
  balliaTitle: 'Ballia Office · Jira Basti, Uttar Pradesh',
  balliaAddress: 'ARTO Office, Jira Basti, Ballia, Uttar Pradesh 277001, India',
  balliaMapsUrl: 'https://maps.app.goo.gl/ryxFqtfTJVzRX9MP8',
  mumbaiTitle: 'Export Coordination Desk · Mumbai',
  mumbaiAddress: 'Bandra Kurla Complex (BKC), Mumbai 400051, Maharashtra, India',
  whatsappDisplay: '+91 87951 85507',
  whatsappUrl: 'https://wa.me/918795185507?text=Hello%20ORBIT%20Natural%20Foods%2C%20I%20would%20like%20to%20enquire%20about%20your%20export%20products.',
  whatsappQrPath: '/assets/aistudio/image_62d4ba46.png',
  telegramDisplay: '+91 87951 85507',
  telegramUrl: 'https://t.me/+918795185507',
  telegramQrPath: '/assets/aistudio/image_1925affc.png',
  email: 'exports@orbitnaturalfoods.com',
};

export interface CertificationGroup {
  groupTitle: string;
  subtitle: string;
  items: {
    code: string;
    authority: string;
    scope: string;
    appliesTo: string;
  }[];
}

export const EXPORT_CERTIFICATION_GROUPS: CertificationGroup[] = [
  {
    groupTitle: 'Mandatory Indian Export Baseline',
    subtitle: 'Statutory registrations governing cross-border food shipments from India',
    items: [
      {
        code: 'DGFT IEC (Importer-Exporter Code)',
        authority: 'Directorate General of Foreign Trade, India',
        scope: 'Mandatory 10-digit trade identifier required for customs clearance and international remittances.',
        appliesTo: 'All Export Consignments',
      },
      {
        code: 'FSSAI Central Export License',
        authority: 'Food Safety & Standards Authority of India',
        scope: 'Legally mandated central food safety licensing endorsed explicitly for food export operations.',
        appliesTo: 'All 8 Food Product Categories',
      },
      {
        code: 'APEDA RCMC Registration',
        authority: 'Agricultural & Processed Food Products Export Dev. Authority',
        scope: 'Scheduled-product export registration covering grains, jaggery, dehydrated vegetables, makhana, and dairy ghee.',
        appliesTo: 'Jaggery · Rice · Corn · Makhana · Ghee · Veg',
      },
      {
        code: 'Spices Board of India RCMC',
        authority: 'Spices Board · Ministry of Commerce & Industry',
        scope: 'Mandatory quality clearance and analytical sampling for culinary garlic/onion spice lots and botanical seasoning grades.',
        appliesTo: 'Dehydrated Garlic & Onion Spice Grades',
      },
    ],
  },
  {
    groupTitle: 'Shipment Quarantine & Destination Compliance',
    subtitle: 'Market-specific certificates issued per consignment upon buyer requirement',
    items: [
      {
        code: 'Phytosanitary Certificate (PQMS)',
        authority: 'Directorate of Plant Protection, Quarantine & Storage',
        scope: 'Certifies plant-origin shipments (moringa, grains, jaggery, alliums, makhana) are free from regulated pests.',
        appliesTo: 'All Plant-Origin Cargo',
      },
      {
        code: 'DGFT e-Certificate of Origin (CoO)',
        authority: 'Authorized Chambers / DGFT Portal',
        scope: 'Establishes Indian origin to qualify buyers for preferential duty under India-UAE CEPA, ASEAN, UK & Australia FTAs.',
        appliesTo: 'All Export Markets',
      },
      {
        code: 'ISO 22000:2018 & HACCP',
        authority: 'Accredited FSMS Certification Bodies',
        scope: 'Preventive food safety management controls across sorting, dehydration, milling, and moisture-barrier packaging.',
        appliesTo: 'Global B2B & Retail Buyers',
      },
      {
        code: 'US FDA & EU ETO/MRL Clearance',
        authority: 'US FDA Prior Notice · NABL / ISO-17025 Labs',
        scope: 'US FDA facility compliance for USA imports; EU (EC) 396/2005 pesticide MRL and Ethylene Oxide (ETO)-free lab certificates.',
        appliesTo: 'USA · EU · UK · Japan · Australia',
      },
      {
        code: 'Halal / Kosher / Organic (NPOP & NOP)',
        authority: 'Accredited Dietary & Organic Agencies',
        scope: 'Prepared per destination requirement for GCC, Southeast Asia, North America, and certified organic procurement lines.',
        appliesTo: 'On Buyer Request / Certified Lots',
      },
    ],
  },
];

export interface PortDestination {
  id: string;
  label: string;
  region: string;
  transitDays: string;
  portCode: string;
}

export const EXPORT_DESTINATIONS: PortDestination[] = [
  { id: 'rotterdam', label: 'Rotterdam (Netherlands / EU)', region: 'Europe', transitDays: '22–26 Days', portCode: 'NLRTM' },
  { id: 'hamburg', label: 'Hamburg (Germany)', region: 'Europe', transitDays: '24–28 Days', portCode: 'DEHAM' },
  { id: 'felixstowe', label: 'Felixstowe / London (UK)', region: 'United Kingdom', transitDays: '21–25 Days', portCode: 'GBFXT' },
  { id: 'newark', label: 'Newark / NY Port (USA)', region: 'North America', transitDays: '26–32 Days', portCode: 'USNYC' },
  { id: 'jebel-ali', label: 'Jebel Ali, Dubai (UAE)', region: 'Middle East / GCC', transitDays: '5–7 Days', portCode: 'AEJEA' },
  { id: 'shanghai', label: 'Shanghai / Ningbo (China)', region: 'East Asia', transitDays: '16–20 Days', portCode: 'CNSHA' },
  { id: 'tokyo', label: 'Tokyo / Yokohama (Japan)', region: 'East Asia', transitDays: '18–22 Days', portCode: 'JPTYO' },
  { id: 'singapore', label: 'Port of Singapore', region: 'Southeast Asia', transitDays: '9–12 Days', portCode: 'SGSIN' },
];
