import { Shield, Stethoscope, Scissors, Ear, Baby, Eye, Bone, Package, Heart, Activity, Syringe, Brain } from "lucide-react";

export type KitItem = { name: string; size?: string; qty: string };
export type Kit = { name: string; items: KitItem[] };
export type ProductCategory = {
  id: string;
  name: string;
  desc: string;
  img: string;
  type: "disposable" | "reusable";
  icon: React.ElementType;
  kits?: Kit[];
  items?: { name: string; details?: string[] }[];
};

export const productCategories: ProductCategory[] = [
  {
    id: "basic-safety", name: "Basic Safety Products", type: "disposable", icon: Shield,
    desc: "Essential hospital safety products — from disposable gowns and gloves to masks and drapes.",
    img: "/images/products/basic-safety.jpg",
    items: [
      { name: "Covid Kit (PPE KIT)", details: ["Coverall / Surgeon Gown", "Shoe Cover", "Face Mask", "Gloves", "Face Shield"] },
      { name: "Face Mask", details: ["3 Ply Elastic (SB)", "3 Ply Elastic (Melt blown)", "3 Ply Tie", "4 Ply Elastic (SB)", "4 Ply Elastic (Melt blown)", "4 Ply Tie", "N95 Mask (3M/Venus)"] },
      { name: "Surgeon Gown", details: ["Fabric: SMMS/SMS", "GSM: 43 GSM", "Full Sleeve", "Sterile"] },
      { name: "Patient Gown", details: ["Fabric: SMMS/SMS", "GSM: 35 GSM", "Half Sleeve / Full Sleeve", "Sterile / Unsterile"] },
      { name: "Bedsheet With Pillow Cover", details: ["Fabric: Spunbond/SMS", "GSM: 40/60/35 GSM", "Single Pack / Bulk Pack"] },
      { name: "Sanitizer", details: ["Liquid Type (100ml/250ml/500ml/5Ltr)", "Gel Type (100ml/250ml/500ml/5Ltr)"] },
      { name: "Mask Buffant", details: ["Non Woven", "3 Ply"] },
      { name: "Cap Surgeon", details: ["Non Woven", "Disposable", "Single Pack / Bulk Pack"] },
      { name: "Cap Gloves", details: ["Latex Material"] },
      { name: "Shoe Cover", details: ["Non Woven", "Biodegradable Shoe Cover", "Light Weight"] },
      { name: "Diapers", details: ["Cotton", "Disposable", "Single Pack / Bulk Pack"] },
      { name: "Underpads", details: ["Latex Material", "Convenient Size"] },
    ],
  },
  {
    id: "urology", name: "Urology", type: "disposable", icon: Stethoscope,
    desc: "Urology Surgery Drapes and Packs for high-performance urological procedures.",
    img: "/images/products/urology.jpg",
    kits: [
      { name: "Urology Drape Kit", items: [
        { name: "Surgeon Gown Large", qty: "6 No's" },
        { name: "Hand Towel", size: "30cm × 30cm", qty: "6 No's" },
        { name: "Medium Sheet", size: "160cm × 120cm", qty: "1 No" },
        { name: "Long Sheet Plain", size: "160cm × 120cm", qty: "1 No" },
        { name: "Leggings Regular", qty: "2 No's" },
        { name: "Hole Drape", size: "160cm × 120cm", qty: "1 No" },
      ]},
    ],
  },
  {
    id: "general-surgery", name: "General Surgery Kits", type: "disposable", icon: Scissors,
    desc: "High-quality non-woven fabric kits for optimal barrier protection and patient safety.",
    img: "/images/products/general-surgery.jpg",
    kits: [
      { name: "General Surgery Kit I", items: [
        { name: "Reinforced Gown", qty: "5 No's" }, { name: "Hand Towel", qty: "5 No's" },
        { name: "Towel With Adhesive", size: "100cm × 100cm", qty: "4 No's" },
        { name: "Medium Sheet With Adhesive", size: "160cm × 160cm", qty: "2 No's" },
        { name: "Trolley Sheet", qty: "1 No" }, { name: "Mayo Cover", qty: "1 No" },
      ]},
      { name: "General Surgery Kit II", items: [
        { name: "Reinforced Gown", qty: "3 No's" }, { name: "Hand Towel", qty: "3 No's" },
        { name: "Large Sheet With Adhesive", size: "210cm × 160cm", qty: "4 No's" },
        { name: "Medium Sheet With Adhesive", size: "160cm × 100cm", qty: "2 No's" },
        { name: "Trolley Sheet", qty: "1 No" }, { name: "Iodine Insize", qty: "1 No" },
      ]},
      { name: "HBSAG Kit (Hepatitis B Surface Antigen)", items: [
        { name: "SMS Back Wrap Around Rf. Gown", qty: "3 No's" }, { name: "Absorbent Hand Wipe", qty: "3 No's" },
        { name: "Leggings", qty: "3 Pairs" }, { name: "Glass", qty: "3 No's" }, { name: "Hood Cap", qty: "3 No's" },
        { name: "Long Sheet", size: "210cm × 210cm", qty: "4 No's" },
        { name: "Medium Sheet", size: "120cm × 150cm", qty: "4 No's" },
        { name: "Mayo Trolley Cover", qty: "1 No" }, { name: "Wrap", qty: "2 No's" },
      ]},
      { name: "HIV Kit I", items: [
        { name: "Reinforced Surgeon Gown SMS", qty: "1 No" }, { name: "Face Mask – 3 Ply", qty: "1 No" },
        { name: "Hood or Monkey Cap", qty: "1 No" }, { name: "Leggings", qty: "1 No" },
        { name: "Gloves", qty: "1 No" }, { name: "Glass", qty: "1 No" },
      ]},
      { name: "HIV Kit II", items: [
        { name: "Reinforced Surgeon Gown SMS", qty: "5 No's" }, { name: "Hand Towel", qty: "5 No's" },
        { name: "Suture Towel", qty: "1 No" }, { name: "Long Sheet PLD/Adhesive", qty: "2 No's" },
        { name: "Medium Sheet PLD", qty: "1 No" }, { name: "Small Sheet PLD/Adhesive", qty: "2 No's" },
        { name: "Mayo Cover PLD", qty: "1 No" }, { name: "Cautery Bag", qty: "1 No" },
        { name: "PLD Wrap", qty: "2 No's" },
      ]},
    ],
  },
  {
    id: "ent", name: "ENT", type: "disposable", icon: Ear,
    desc: "ENT Surgical Drapes for sterile, fluid-resistant barrier during head and neck surgeries.",
    img: "/images/products/ent.jpg",
    kits: [
      { name: "ENT Drape Kit", items: [
        { name: "Surgeon Gown Large", qty: "2 No's" },
        { name: "Hand Towel", size: "30cm × 30cm", qty: "4 No's" },
        { name: "Medium Sheet With Adhesive", size: "100cm × 100cm", qty: "2 No's" },
        { name: "Small Sheet Adhesive", size: "80cm × 80cm", qty: "2 No's" },
        { name: "Long Sheet Adhesive", size: "160cm × 225cm", qty: "1 No" },
        { name: "Center Hole Sheet With 3' Hole", size: "80cm × 80cm", qty: "1 No" },
      ]},
    ],
  },
  {
    id: "gynecology", name: "Gynecology", type: "disposable", icon: Baby,
    desc: "Gynecology and Obstetric Surgery Kits for cesarean sections and lithotomy-based interventions.",
    img: "/images/products/gynecology.jpg",
    kits: [
      { name: "Gynecology Kit", items: [
        { name: "Surgeon Gown Back Tie", qty: "2 No's" }, { name: "Face Mask", qty: "2 No's" },
        { name: "Surgeon Cap", qty: "2 No's" }, { name: "Leggings Still Knee XL", qty: "2 No's" },
        { name: "Cesarean Drape With Collecting Funnel", qty: "1 No" },
        { name: "Bottom Sheet", size: "150cm × 220cm", qty: "1 No" },
        { name: "Trolley Cover", size: "160cm × 180cm", qty: "1 No" },
      ]},
      { name: "Cesarean Delivery Kit I", items: [
        { name: "Rf. Surgeon Gown Back Tie", qty: "3 No's" }, { name: "Leggings", qty: "3 Pairs" },
        { name: "Delivery Drape With Collecting Funnel", qty: "1 No" },
        { name: "Large Sheet", size: "210cm × 160cm", qty: "1 No" },
        { name: "Medium Sheet", size: "150cm × 160cm", qty: "1 No" },
        { name: "Umbilical Cord Clamp", qty: "2 No's" }, { name: "Baby Wear", qty: "2 No's" },
        { name: "Gauze Mopping Pad", qty: "2 No's" },
      ]},
      { name: "Cesarean Delivery Kit II", items: [
        { name: "Surgeon Gown", qty: "3 No's" }, { name: "Hand Towel", qty: "3 No's" },
        { name: "Large Sheet With Adhesive", qty: "1 No" }, { name: "Medium Sheet", qty: "2 No's" },
        { name: "Small Sheet With Adhesive", qty: "1 No" }, { name: "Under Pad", qty: "1 No" },
        { name: "Trolley Sheet", qty: "1 No" }, { name: "Mayo Stand Cover", qty: "1 No" },
        { name: "Under Pad With Adhesive", qty: "1 No" }, { name: "Baby Sheet", qty: "1 No" },
        { name: "ID Band", qty: "2 No" },
      ]},
      { name: "Embryo Transfer Kit", items: [
        { name: "Rf. Gown", qty: "1 No" }, { name: "Absorbent Hand Wipe", qty: "1 No" },
        { name: "Center Hole Sheet", qty: "1 No" },
      ]},
      { name: "Ovum Pick Up Kit", items: [
        { name: "Rf. Gown", qty: "1 No" }, { name: "Absorbent Hand Wipe", qty: "1 No" },
        { name: "Leggings", qty: "1 Pair" }, { name: "Center Hole Sheet", qty: "1 No" },
        { name: "TV Probe Cover", qty: "1 No" },
      ]},
      { name: "LSCS Pack", items: [
        { name: "Surgeon Gown Wrap Around SMS", qty: "3 No's" }, { name: "Hand Towel", qty: "4 No's" },
        { name: "Large Sheet With Adhesive", qty: "2 No's" }, { name: "Medium Sheet / Adhesive", qty: "4 No's" },
        { name: "Small Sheet / Adhesive", qty: "1 No" }, { name: "Cautery Bag", qty: "2 No's" },
        { name: "Wrap", qty: "1 No" },
      ]},
      { name: "MTP Kit", items: [
        { name: "Surgeon Gown Wrap Around SMS", qty: "2 No's" }, { name: "Hand Towel", qty: "2 No's" },
        { name: "Medium Sheet / Adhesive", qty: "4 No's" }, { name: "Baby Receiving Sheet", qty: "1 No" },
        { name: "Baby Wrap", qty: "1 No" }, { name: "Leggings", qty: "2 No's" },
        { name: "Maternity Sheet", qty: "1 No" }, { name: "Wrap", qty: "1 No" },
      ]},
    ],
  },
  {
    id: "ophthalmology", name: "Ophthalmology", type: "disposable", icon: Eye,
    desc: "Designed for ophthalmic procedures requiring the highest level of accuracy and sterility.",
    img: "/images/products/ophthalmology.jpg",
    kits: [
      { name: "Cataract Drape Kit", items: [
        { name: "Surgeon Gown Large", qty: "2 No's" },
        { name: "Hand Towel", size: "30cm × 30cm", qty: "4 No's" },
        { name: "Trolley Sheet", size: "160cm × 120cm", qty: "1 No" },
        { name: "Plain Sheet", size: "80cm × 80cm", qty: "1 No" },
        { name: "Head Drape", size: "100cm × 100cm", qty: "1 No" },
      ]},
    ],
  },
  {
    id: "orthopedic", name: "Orthopedic", type: "reusable", icon: Bone,
    desc: "Orthopedic Surgical Packs from arthroscopy to total joint replacements.",
    img: "/images/products/orthopedic.jpg",
    kits: [
      { name: "Total Knee or Hip Replacement Pack", items: [
        { name: "Reinforced Wrap Around Gown", qty: "4 No's" }, { name: "Absorbent Hand Wipe", qty: "4 No's" },
        { name: "Main Drape With Wing Sheet", qty: "1 No" }, { name: "Top Sheet", size: "200cm × 160cm", qty: "1 No" },
        { name: "Bottom Sheet", size: "220cm × 160cm", qty: "1 No" },
        { name: "Long Sheet", size: "210cm × 160cm", qty: "3 No's" },
        { name: "Medium Sheet", size: "115cm × 80cm", qty: "2 No's" },
        { name: "Trolley Sheet", size: "150cm × 180cm", qty: "1 No" },
        { name: "Leggings For Patient", qty: "1 No" }, { name: "Disposable Bag", qty: "1 No" },
        { name: "Wrap", qty: "2 No's" },
      ]},
      { name: "Ortho Kit I", items: [
        { name: "Reinforced Wrap Around Gown", qty: "3 No's" }, { name: "Absorbent Hand Wipe", qty: "3 No's" },
        { name: "PLD Sheet Large", size: "160cm × 200cm", qty: "2 No's" },
        { name: "PLD Sheet Medium", size: "120cm × 160cm", qty: "4 No's" },
        { name: "Medium Sheet", size: "120cm × 160cm", qty: "4 No's" },
        { name: "Mayo Trolley Cover", qty: "1 No" }, { name: "Mopping Pad", qty: "3 No's" },
        { name: "Wrap", qty: "2 No's" },
      ]},
      { name: "Ortho Kit II", items: [
        { name: "Back Wrap Surgeon Gown", qty: "3 No's" }, { name: "Absorbent Hand Wipe", qty: "3 No's" },
        { name: "Large Sheet Adhesive", size: "210cm × 160cm", qty: "4 No's" },
        { name: "Medium Sheet Adhesive", size: "160cm × 150cm", qty: "4 No's" },
        { name: "Wrap", qty: "2 No's" },
      ]},
      { name: "Ortho Kit III", items: [
        { name: "Reinforced Wrap Around Gown", qty: "3 No's" }, { name: "Absorbent Hand Wipe", qty: "3 No's" },
        { name: "Hip U Drape With Wing Sheet", qty: "1 No" },
        { name: "Coated Long Sheet With Release", qty: "1 No" },
        { name: "Coated Medium Sheet With Release", qty: "2 No's" },
        { name: "Trolley Cover", qty: "1 No" }, { name: "Wrap", qty: "2 No's" },
      ]},
      { name: "Ortho Kit IV", items: [
        { name: "Reinforced Wrap Around Gown", qty: "5 No's" }, { name: "Hand Towel", qty: "5 No's" },
        { name: "Cautery Bag", qty: "1 No" }, { name: "Large Sheet With Adhesive", qty: "2 No's" },
        { name: "Medium Sheet With Adhesive", qty: "5 No's" }, { name: "Bottom Sheet", qty: "1 No" },
        { name: "Trolley Sheet", qty: "2 No's" }, { name: "Wrappers", qty: "1 No" },
      ]},
      { name: "Ortho Kit V", items: [
        { name: "Surgical Wraparound Reinforce Gown", qty: "3 No's" }, { name: "Hand Towel", qty: "3 No's" },
        { name: "Trolley Sheet", qty: "2 No's" }, { name: "Large Sheet With Adhesive", qty: "3 No's" },
        { name: "Towel", qty: "5 No's" }, { name: "Plain Sheet", qty: "1 No" },
        { name: "Cautery Bag", qty: "1 No" }, { name: "Release Tep", qty: "2 No's" },
        { name: "Wrap", qty: "1 No" },
      ]},
    ],
  },
  {
    id: "patient-care", name: "Patient Care Kits", type: "reusable", icon: Package,
    desc: "Essential hygiene and comfort items for hospital stays or home recovery.",
    img: "/images/products/patient-care.jpg",
    kits: [
      { name: "Day Care Set", items: [
        { name: "Patient Gown", qty: "1 No" }, { name: "Bed Sheet", size: "225cm × 160cm", qty: "2 No's" },
        { name: "Pillow Cover", qty: "1 No" }, { name: "Patient Cap", qty: "1 No" },
      ]},
    ],
  },
  {
    id: "cardiology", name: "Cardiology (CABG Kits)", type: "disposable", icon: Heart,
    desc: "Cardiothoracic disposable packs for CABG and angiography interventions.",
    img: "/images/products/cardiology.jpg",
    kits: [
      { name: "CABG Kit I", items: [
        { name: "Reinforced Gown", qty: "4 No's" }, { name: "Hand Towel", qty: "4 No's" },
        { name: "PLD Sheet", size: "100cm × 100cm", qty: "1 No" },
        { name: "Center Hole Sheet", size: "250cm × 250cm", qty: "1 No" },
        { name: "Trolley Sheet", size: "160cm × 120cm", qty: "4 No's" },
        { name: "Abdominal Sheet", size: "120cm × 150cm", qty: "2 No's" },
        { name: "Waist Sheet", size: "50cm × 50cm", qty: "1 No" },
        { name: "Instrument Bag", size: "30cm × 30cm", qty: "2 No's" },
        { name: "Long Sheet", size: "250cm × 160cm", qty: "2 No's" },
        { name: "Head Drape", size: "180cm × 160cm", qty: "2 No's" },
        { name: "Leg Drape", size: "180cm × 160cm", qty: "2 No's" },
        { name: "Side Sheet", size: "160cm × 100cm", qty: "2 No's" },
        { name: "Center Sheet", size: "100cm × 150cm", qty: "1 No" },
        { name: "Wrap", qty: "2 No's" },
      ]},
      { name: "CABG Kit II", items: [
        { name: "Reinforced Gown", qty: "4 No's" }, { name: "Hand Towel", qty: "4 No's" },
        { name: "Bottom Sheet", qty: "1 No" }, { name: "Leg Cover", qty: "2 No's" },
        { name: "Leg Sheet", qty: "1 No" }, { name: "Groin Sheet", qty: "1 No" },
        { name: "Abdomen Sheet", qty: "1 No" }, { name: "Side Sheet", qty: "2 No's" },
        { name: "Screen Sheet", qty: "1 No" }, { name: "Gauge Sheet", qty: "1 No" },
        { name: "Fobler Sheet", qty: "1 No" }, { name: "Pump Sheet", qty: "1 No" },
        { name: "Cautery Bag", qty: "4 No's" },
      ]},
      { name: "CABG Kit (Steri Drape)", items: [
        { name: "Cautery Bags", qty: "4 No's" }, { name: "Operation Tape", qty: "3 No's" },
        { name: "Hand Towels", qty: "4 No's" }, { name: "Instrument Table Cover (L)", qty: "1 No" },
        { name: "Adhesive Towel Drape (M)", qty: "4 No's" }, { name: "Adhesive Drape Sheet (L)", qty: "1 No" },
        { name: "Instrument Table Cover", qty: "1 No" }, { name: "Triangular Drape Sheet", qty: "2 No's" },
        { name: "Bilateral Split Sheet", qty: "1 No" },
      ]},
      { name: "Angio Kit", items: [
        { name: "Reinforced Gown", qty: "3 No's" }, { name: "Hand Towel", qty: "3 No's" },
        { name: "Main Drape With Adhesive", qty: "1 No" },
        { name: "Large Sheet Double Layer With Adhesive", qty: "1 No" },
        { name: "Medium Sheet Double Layer & Adhesive", qty: "2 No's" },
        { name: "Center Hole Sheet", size: "80cm × 80cm", qty: "1 No" },
        { name: "C-Arm Cover", qty: "1 No" },
      ]},
    ],
  },
  {
    id: "transplant", name: "Transplant Surgery Kit", type: "reusable", icon: Activity,
    desc: "High-quality SMS fabric meeting AAMI Level 3 standards for critical transplant procedures.",
    img: "/images/products/transplant.jpg",
    kits: [
      { name: "Liver Transplant Kit", items: [
        { name: "Reinforced Wrap Around Gown", qty: "3 No's" }, { name: "Hand Towel", qty: "3 No's" },
        { name: "Large Sheet", qty: "1 No" }, { name: "Screen Sheet", qty: "1 No" },
        { name: "Medium Sheet", qty: "4 No's" }, { name: "Trolley Sheet", qty: "1 No" },
        { name: "Mayo Cover", qty: "1 No" }, { name: "Cautery Bag", qty: "1 No" },
        { name: "Release", qty: "2 No's" },
      ]},
      { name: "Kidney Transplant Kit", items: [
        { name: "Reinforced Wrap Around Gown", qty: "5 No's" }, { name: "Absorbent Hand Wipe", qty: "5 No's" },
        { name: "Top Sheet", size: "210cm × 160cm", qty: "5 No's" }, { name: "Stretch", qty: "10 No's" },
        { name: "Leggings", qty: "3 No's" }, { name: "Mayo Cover", qty: "1 No" },
        { name: "Disposable Bag", qty: "1 No" }, { name: "Wrap", qty: "2 No's" },
      ]},
    ],
  },
  {
    id: "scope-surgery", name: "Scope Surgery Kit", type: "disposable", icon: Syringe,
    desc: "Sterile, single-use kits for efficient setup and optimal fluid control during laparoscopic procedures.",
    img: "/images/products/scope-surgery.jpg",
    kits: [
      { name: "Laparoscopy Kit I", items: [
        { name: "Rf. Gown Back Tie", qty: "2 No's" }, { name: "Leggings", qty: "2 No's" },
        { name: "Plain Sheet", size: "160cm × 100cm", qty: "2 No's" },
        { name: "Plain Sheet", size: "200cm × 160cm", qty: "2 No's" },
      ]},
      { name: "Laparoscopy Kit II", items: [
        { name: "Rf. Gown Back Tie", qty: "3 No's" }, { name: "Hand Towel", qty: "3 No's" },
        { name: "Top Sheet", size: "210cm × 160cm", qty: "1 No" },
        { name: "Bottom Sheet", size: "210cm × 160cm", qty: "1 No" },
        { name: "Side Sheet", size: "150cm × 160cm", qty: "4 No's" },
        { name: "Instrument Bag", size: "35cm × 20cm", qty: "2 No's" },
        { name: "Leggings", qty: "2 No's" }, { name: "Mayo Cover", qty: "1 No" },
      ]},
    ],
  },
  {
    id: "neurology", name: "Neurology", type: "reusable", icon: Brain,
    desc: "Designed for delicate neurosurgical interventions with sterile field and optimal fluid control.",
    img: "/images/products/neurology.jpg",
    kits: [
      { name: "Craniotomy Kit", items: [
        { name: "Reinforced Gown", qty: "4 No's" }, { name: "Hand Towel", qty: "4 No's" },
        { name: "Trolley Sheet", qty: "1 No" }, { name: "Large Sheet", qty: "1 No" },
        { name: "Medium Sheet", qty: "5 No's" }, { name: "Central Hole Towel", qty: "1 No" },
      ]},
      { name: "Lamino Spinal Drape Kit", items: [
        { name: "Lamino Spinal Drape", size: "250cm × 270cm", qty: "1 No" },
      ]},
    ],
  },
];
