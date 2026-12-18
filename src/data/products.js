// ============================================================
// PRODUCT DATA — edit names, prices and details here.
// Anything marked "EDIT:" is example text — replace with real info.
// To add a product: copy one object, change the fields, and put
// its image inside src/assets/products/ then import it below.
// ============================================================

import cuva15g from '../assets/products/cuva-15g.webp'
import montLvz from '../assets/products/mont-lvz.webp'
import cuvaD3 from '../assets/products/cuva-d3.webp'
import axsova from '../assets/products/axova-1.webp'
import curoD3 from '../assets/products/curo-d3-1.webp'
import curovaz from '../assets/products/curovaz-1.webp'

const products = [
  {
    id: 'cuva-15g',
    name: 'Cuva 15g',
    tagline: 'Mega benefits for everyday strength & stamina',
    category: 'Nutraceutical',
    image: cuva15g,
    composition:
      'Omega 3 Fatty Acids, Green Tea Extract, Ginseng, Ginkgo Biloba Ext., Grape Seed Extract, Garlic Oil, Multivitamins, Multiminerals & Antioxidants with Trace Elements Soft Gelatin Capsules',
    pack: '10 x 1 x 10 Softgel Capsules',
    price: 'Rs. 250 / strip', // EDIT: replace with actual MRP
    highlights: [
      'Improves stamina & rejuvenates strength',
      'Protects heart — omega 3 lowers triglycerides',
      'Potent antioxidant, protects eyes',
    ],
  },
  {
    id: 'mont-lvz',
    name: 'Mont-Lvz',
    tagline: 'Potent anti-allergic — blow away allergic rhinitis',
    category: 'Anti-Allergic',
    image: montLvz,
    composition: 'Levocetirizine 5 mg + Montelukast 10 mg Tablets',
    pack: '10 x 15 Tablets',
    price: 'Rs. 120 / strip', // EDIT: replace with actual MRP
    highlights: [
      'Relief in seasonal & perennial allergic rhinitis',
      'Reduces sneezing, runny nose & nasal congestion',
      'Minimal sedation compared to older antihistamines',
    ],
  },
  {
    id: 'cuva-d3',
    name: 'Cuva-D3 Nano Shots',
    tagline: 'For normalizing Vitamin D3 levels',
    category: 'Vitamin D3',
    image: cuvaD3,
    composition:
      'Cholecalciferol 60,000 I.U. Oral Solution (Nano Shots) — NDDS formulation with Vitamin D3 encapsulated in lipid nanoparticles',
    pack: '4 Nano Shots Bottle of 5 ml',
    price: 'Rs. 180 / pack', // EDIT: replace with actual MRP
    highlights: [
      'Enhances intestinal absorption of calcium & phosphorus',
      'Prescribed in osteoporosis, osteopenia & malabsorption',
      'Once a week for 8 weeks, then maintenance dose',
    ],
  },
  {
    id: 'axsova-500',
    name: 'Axsova-500',
    tagline: 'Powerful antibiotic for bacterial infections',
    category: 'Antibiotic',
    image: axsova,
    composition: 'Cefuroxime Axetil IP eq. to Cefuroxime 500 mg Tablets',
    pack: '10 x 1 x 10 Tablets', // EDIT: confirm pack size
    price: 'Rs. 450 / strip', // EDIT: replace with actual MRP
    highlights: [
      'Broad-spectrum antibiotic, stable to beta-lactamase',
      'Indicated in pneumonia, AECB, COPD & cellulitis',
      'High clinical success rate in challenging infections',
    ],
  },
  {
    id: 'curo-d3',
    name: 'Curo-D3 500mg',
    tagline: 'Better musculoskeletal support, every day',
    category: 'Calcium Supplement',
    image: curoD3,
    composition:
      'Calcium Carbonate 1250 mg (Elemental Calcium 500 mg), Magnesium Bisglycinate 100 mg, Vitamin D3 600 IU Tablets',
    pack: '10 x 1 x 15 Tablets',
    price: 'Rs. 150 / strip', // EDIT: replace with actual MRP
    highlights: [
      'Relieves cramps, supports joints & reduces fatigue',
      'Magnesium bisglycinate improves grip strength & BMD',
      'For muscle cramp, joint pain & osteoarthritis',
    ],
  },
  {
    id: 'curovaz-d',
    name: 'Curovaz-D',
    tagline: 'Sustained relief from reflux & acidity',
    category: 'Gastro (PPI + Prokinetic)',
    image: curovaz,
    composition:
      'Esomeprazole 40 mg (Gastro Resistant) & Domperidone 30 mg (Sustained Release) Capsules',
    pack: '10 x 15 Capsules',
    price: 'Rs. 110 / strip', // EDIT: replace with actual MRP
    highlights: [
      'Esomeprazole heals gastric & duodenal ulcers, relieves GERD',
      'Domperidone relieves nausea, bloating & delayed gastric emptying',
      'Rapid, sustained relief from acid reflux symptoms',
    ],
  },
]

export default products
