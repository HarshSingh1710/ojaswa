import { Product } from '../types';

import wellnessKitImage from '../assets/images/ojaswa_wellness_kit_sidhi_1793010499750.jpg';
import xlOilImage from '../assets/images/ojaswa_xl_oil_sidhi_1793010500431.jpg';
import goldCapsulesImage from '../assets/images/ojaswa_gold_capsules_sidhi_1793010503463.jpg';
import goldPowderImage from '../assets/images/ojaswa_gold_powder_sidhi_1793010502567.jpg';

export const WELLNESS_KIT: Product = {
  id: 'ojaswa-tri-system-kit',
  name: 'OJASWA Complete Wellness Kit',
  subtitle: 'The Unified Ayurvedic Vitality Tri-System',
  category: 'Coordinated Tri-System',
  price: 3499,
  mrp: 4999,
  rating: 4.9,
  reviewCount: 384,
  tag: 'Recommended Complete Regimen',
  size: 'XL Oil (100ml) + 60 Capsules + Powder (100g)',
  image: wellnessKitImage,
  shortDescription: 'The comprehensive 3-step Ayurvedic vitality ritual combining topical cellular stimulation with daytime sustained vigor and nocturnal restorative Rasayana.',
  fullDescription: 'Crafted under the auspices of Sidhi Enterprises, the OJASWA Complete Wellness Kit unites ancient Rasayana wisdom with contemporary purity. By synergizing external rejuvenation through OJASWA XL Oil, cellular stamina via OJASWA Gold Capsules, and deep metabolic nourishment with OJASWA Gold Powder, this system addresses the root cause of vitality depletion without artificial stimulants or dependency.',
  benefits: [
    'Synergistic internal & external revitalisation',
    'Supports healthy micro-circulation and muscle tone',
    'Adaptogenic resilience against mental fatigue & stress',
    'Enhances natural Ojas (vital glow, stamina, and resilience)',
    '100% plant-based and mineral bhasma, non-hormonal'
  ],
  keyIngredients: [
    { name: 'KSM-66 Ashwagandha', sanskritName: 'Withania Somnifera', role: 'Calms Vata, restores deep nervous system equilibrium' },
    { name: 'Purified Himalayan Shilajit', sanskritName: 'Shuddha Asphaltum', role: 'Rich in 84+ minerals & fulvic acid for cellular energy' },
    { name: 'Swarna Bhasma Preparation', sanskritName: 'Purified Gold Calx', role: 'Classical catalyst enhancing nutrient bio-availability' },
    { name: 'Gokshura & Safed Musli', sanskritName: 'Tribulus & Chlorophytum', role: 'Nourishes reproductive and muscular dhatus' },
    { name: 'Bala & Sesame Taila', sanskritName: 'Sida Cordifolia', role: 'External muscle strengthener and tissue rejuvenator' }
  ],
  howToUse: [
    { step: 'Morning Vitality', instruction: 'Take 1 OJASWA Gold Capsule after breakfast with lukewarm water or warm almond milk.' },
    { step: 'Evening Ritual', instruction: 'Gently massage 5–8 drops of OJASWA XL Oil onto pulse points and targeted areas in circular motions.' },
    { step: 'Night Restoration', instruction: 'Stir 1 scoop (3–5g) of OJASWA Gold Powder into warm milk 30 minutes before retiring for the night.' }
  ],
  labCert: {
    batchNo: 'SE-OJ-2026-B04',
    heavyMetals: 'ND (Not Detected) — ICP-MS Verified',
    microbialPurity: 'Passed — USP 2021/2022 Criteria',
    ayushRef: 'AYUSH-GMP/DL-392/SE'
  }
};

export const INDIVIDUAL_PRODUCTS: Product[] = [
  {
    id: 'ojaswa-xl-oil',
    name: 'OJASWA XL Oil',
    subtitle: 'Revitalising Botanical Massage Elixir',
    category: 'Topical Vitality',
    price: 1299,
    mrp: 1699,
    rating: 4.8,
    reviewCount: 247,
    tag: 'External Elixir',
    size: '100ml / 3.4 fl oz',
    image: xlOilImage,
    shortDescription: 'Slow-infused botanical massage oil with Bala, Ashwagandha, and Cold-Pressed Black Sesame to invigorate microcirculation and soothe fatigued tissues.',
    fullDescription: 'Formulated in accordance with the classical Taila Paka Vidhi method, OJASWA XL Oil undergoes a meticulous 72-hour slow herb-decoction process. The pure sesame oil base acts as an ideal carrier (Yogavahi), delivering the active lipophilic phyto-nutrients of Bala, Shatavari, and Ashwagandha deep into underlying dermal tissues.',
    benefits: [
      'Stimulates cutaneous warmth and healthy local blood flow',
      'Helps alleviate muscular tension and stiffness',
      'Deeply nourishing non-greasy absorption with organic botanicals',
      'Free from mineral oils, liquid paraffin, and synthetic fragrances',
      'Packaged in UV-protective dark emerald glass with precision pump'
    ],
    keyIngredients: [
      { name: 'Bala Root', sanskritName: 'Sida Cordifolia', role: 'Revered for muscular strength and neuromuscular tone' },
      { name: 'Cold-Pressed Sesame Oil', sanskritName: 'Tila Taila', role: 'Deeply penetrating Ayurvedic base rich in antioxidants' },
      { name: 'Ashwagandha', sanskritName: 'Withania Somnifera', role: 'Revitalises nerve endings and provides soothing comfort' },
      { name: 'Jyotishmati', sanskritName: 'Celastrus Paniculatus', role: 'Promotes micro-vascular circulation and tissue warmth' }
    ],
    howToUse: [
      { step: 'Dispense', instruction: 'Press 4–6 drops of oil onto clean palms.' },
      { step: 'Warm', instruction: 'Rub palms gently together to activate the botanical terpenes with body warmth.' },
      { step: 'Apply', instruction: 'Massage with light, upward circular motions until absorbed. Best applied before evening bath or before sleep.' }
    ],
    labCert: {
      batchNo: 'SE-OJ-OIL-921',
      heavyMetals: 'Compliant with AYUSH Schedule T',
      microbialPurity: 'Zero fungal or bacterial contamination',
      ayushRef: 'AYUSH-GMP/DL-392/SE'
    }
  },
  {
    id: 'ojaswa-gold-capsules',
    name: 'OJASWA Gold Capsules',
    subtitle: 'Standardized Adaptogenic Stamina Complex',
    category: 'Daily Vigor',
    price: 1499,
    mrp: 1999,
    rating: 4.9,
    reviewCount: 312,
    tag: 'Internal Stamina',
    size: '60 Vegetarian Capsules (30-day supply)',
    image: goldCapsulesImage,
    shortDescription: 'Potent vitality capsules combining certified Himalayan Shilajit, KSM-66 Ashwagandha, and micro-refined Swarna Bhasma for enduring energy.',
    fullDescription: 'OJASWA Gold Capsules provide sustained, non-jittery energy by supporting mitochondrial efficiency and hormone equilibrium. Unlike caffeine or synthetic stimulants that exhaust the adrenal glands, this adaptogenic formula fortifies the bodys innate resilience against physical fatigue, stress, and mental drain.',
    benefits: [
      'Encourages natural stamina and physical endurance without crashes',
      'Aids healthy stress hormone (cortisol) balance',
      'Promotes cellular rejuvenation and oxygen uptake',
      'Encapsulated in 100% plant-cellulose vegetarian HPMC shells',
      'Amber apothecary bottle preserves volatile botanical bioactives'
    ],
    keyIngredients: [
      { name: 'Purified Shilajit Extract (50% Fulvic)', sanskritName: 'Shuddha Shilajit', role: 'Delivers ionic minerals directly to cellular mitochondria' },
      { name: 'KSM-66 Ashwagandha (5% Withanolides)', sanskritName: 'Withania Somnifera', role: 'Clinically studied adaptogen that modulates systemic stress' },
      { name: 'Swarna Bhasma (Gold Calx)', sanskritName: 'Ayurvedic Swarna Bhasma', role: 'Traditional Rasayana enhancer known to amplify formulation synergy' },
      { name: 'Safed Musli Extract', sanskritName: 'Chlorophytum Borivilianum', role: 'Rebuilds vitality reserves and supports reproductive vigor' }
    ],
    howToUse: [
      { step: 'Dosage', instruction: '1 capsule twice daily, or 2 capsules once daily.' },
      { step: 'Timing', instruction: 'Consume 20 minutes after breakfast and dinner.' },
      { step: 'Anupana (Carrier)', instruction: 'For maximum absorption, take with warm milk, coconut water, or lukewarm water.' }
    ],
    labCert: {
      batchNo: 'SE-OJ-CAP-843',
      heavyMetals: 'ND — Lead, Arsenic, Cadmium, Mercury strictly within safety limits',
      microbialPurity: '100% Pathogen Free',
      ayushRef: 'AYUSH-GMP/DL-392/SE'
    }
  },
  {
    id: 'ojaswa-gold-powder',
    name: 'OJASWA Gold Powder',
    subtitle: 'Nocturnal Rasayana Rejuvenation Formula',
    category: 'Night Restoration',
    price: 1199,
    mrp: 1599,
    rating: 4.8,
    reviewCount: 189,
    tag: 'Restorative Blend',
    size: '100g / 3.5 oz (approx. 25 servings)',
    image: goldPowderImage,
    shortDescription: 'Traditional powdered herbal elixir infused with pure Kashmiri Saffron, Gokshura, and Shatavari to foster deep restorative sleep and Ojas synthesis.',
    fullDescription: 'In classical Ayurveda, Ojas is the finest essence of digestion and metabolism, synthesized during the deep phases of restful sleep. OJASWA Gold Powder is formulated to be taken in the evening, gently pacifying aggravated Vata and Pitta doshas while delivering potent botanical nourishment that leaves you refreshed and energized upon waking.',
    benefits: [
      'Facilitates deep, uninterrupted restorative sleep architecture',
      'Supports nighttime tissue repair and cellular recovery',
      'Infused with royal Kashmiri Saffron (Kesar) for antioxidant radiance',
      'Mild natural sweet-spicy taste with zero artificial sweeteners or cane sugar',
      'Supplied in an airtight matte canister with a dedicated dosing measure'
    ],
    keyIngredients: [
      { name: 'Kashmiri Mongra Saffron', sanskritName: 'Kumkuma / Kesar', role: 'Priced for mood balance, cellular rejuvenation, and skin glow' },
      { name: 'Gokshura', sanskritName: 'Tribulus Terrestris', role: 'Supports kidney, urinary, and reproductive vitality' },
      { name: 'Shatavari Root', sanskritName: 'Asparagus Racemosus', role: 'Deeply cooling and nourishing Rasayana herb' },
      { name: 'Jaiphal & Green Cardamom', sanskritName: 'Myristica & Elaichi', role: 'Aids digestive agni and promotes restful nocturnal calmness' }
    ],
    howToUse: [
      { step: 'Measure', instruction: 'Take 1 level scoop (approx. 4g) using the included measuring spoon.' },
      { step: 'Mix', instruction: 'Whisk into 150ml of warm dairy milk, oat milk, or warm water.' },
      { step: 'Savor', instruction: 'Sip slowly 30 minutes before sleep as a calming nightly mindful ritual.' }
    ],
    labCert: {
      batchNo: 'SE-OJ-PWD-407',
      heavyMetals: 'ND via ICP-MS testing',
      microbialPurity: 'Zero microbial growth detected',
      ayushRef: 'AYUSH-GMP/DL-392/SE'
    }
  }
];

export const ALL_PRODUCTS = [WELLNESS_KIT, ...INDIVIDUAL_PRODUCTS];

export const BOTANICAL_INGREDIENTS = [
  {
    name: 'Purified Himalayan Shilajit',
    sanskrit: 'Shuddha Shilajit',
    description: 'Sourced at 16,000 feet from pristine Himalayan rocks. Purified through classical Triphala decoctions, yielding >50% bio-active fulvic acid for cellular energy.',
    origin: 'Ladakh Himalayas, India',
    property: 'Balya & Rasayana'
  },
  {
    name: 'KSM-66 Organic Ashwagandha',
    sanskrit: 'Withania Somnifera',
    description: 'The worlds highest concentration full-spectrum root extract, cultivated in Rajasthan. Clinically verified to lower serum cortisol and elevate natural vitality.',
    origin: 'Rajasthan, India',
    property: 'Medhya & Vajikarana'
  },
  {
    name: 'Kashmiri Mongra Kesar',
    sanskrit: 'Crocus Sativus',
    description: 'Grade-1 deep crimson stigmas hand-picked from the sunlit valleys of Pampore. Abundant in crocin and safranal for antioxidant defense and mood stability.',
    origin: 'Pampore, Kashmir',
    property: 'Varnya & Tridoshahara'
  },
  {
    name: 'Safed Musli & Gokshura',
    sanskrit: 'Chlorophytum & Tribulus',
    description: 'Traditional Ayurvedic roots carefully wild-crafted to tonify Dhatus (bodily tissues) and sustain long-term stamina without hormonal disruption.',
    origin: 'Madhya Pradesh, India',
    property: 'Dhatu Poshaka'
  }
];

export const TRUST_PILLARS = [
  {
    title: 'AYUSH & GMP Certified',
    description: 'Manufactured in state-of-the-art facilities following strict Ayurvedic pharmacopoeial standards and Good Manufacturing Practices.'
  },
  {
    title: 'Heavy Metal Lab Tested',
    description: 'Every batch is rigorously tested via ICP-MS spectroscopy for lead, arsenic, mercury, and cadmium to guarantee total consumer safety.'
  },
  {
    title: '100% Unadulterated Botanicals',
    description: 'Zero steroids, zero synthetic sildenafil analogues, zero artificial colorants, and zero parabens. Honest botanical wellness.'
  },
  {
    title: 'Discreet Pan-India Delivery',
    description: 'Shipped in tamper-proof, plain brown protective boxing with tracked express couriers (Delhivery, BlueDart) and COD option.'
  }
];

export const FREQUENT_QUESTIONS = [
  {
    question: 'How do the three products in the OJASWA Wellness Kit work together?',
    answer: 'The OJASWA Tri-System is designed for 360-degree synergy: OJASWA Gold Capsules provide sustained mitochondrial energy and stress resistance throughout your active hours; OJASWA XL Oil provides external micro-vascular stimulation and muscular comfort through targeted herbal massage; and OJASWA Gold Powder supplies deep Rasayana nourishment at bedtime to foster cellular regeneration during sleep.'
  },
  {
    question: 'Who manufactures OJASWA and how can I verify authenticity?',
    answer: 'OJASWA is exclusively formulated and distributed by Sidhi Enterprises. Every genuine package bears our proprietary tamper-evident holographic seal, batch QR code linking to third-party lab verification, and registered manufacturing license numbers.'
  },
  {
    question: 'Can I take OJASWA products if I am taking other daily supplements?',
    answer: 'OJASWA formulations consist of standardized botanical extracts and classical Bhasmas. For general multivitamins, there are typically no contraindications. However, if you are currently taking prescription pharmaceutical medications (particularly for blood pressure or cardiac conditions), we always advise consulting your physician or an Ayurvedic Vaidya prior to starting.'
  },
  {
    question: 'How long until I experience noticeable vitality benefits?',
    answer: 'Because OJASWA works holistically to replenish deep Dhatus (tissues) rather than creating artificial caffeine-like spikes, most patrons observe enhanced morning freshness, calmer stamina, and physical vitality within 14 to 21 days of disciplined daily usage.'
  },
  {
    question: 'Is Cash on Delivery (COD) supported across India?',
    answer: 'Yes! Sidhi Enterprises provides Cash on Delivery (COD) service across over 19,000 Indian pin codes, alongside secure UPI, Debit/Credit Card, and NetBanking options. All shipments are dispatched in discreet, unbranded exterior packaging.'
  }
];
