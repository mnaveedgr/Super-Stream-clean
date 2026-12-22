import heroCarpetImg from '../assets/images/hero_carpet_steam_1797953325757.jpg';
import heroSofaImg from '../assets/images/hero_sofa_upholstery_1797953324675.jpg';
import heroTruckMountImg from '../assets/images/hero_truck_mount_1797953325236.jpg';
import serviceCrbImg from '../assets/images/service_crb_agitation_1797953324660.jpg';
import serviceRugImg from '../assets/images/service_rug_restoration_1797953325662.jpg';

const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const BRAND_ASSETS = {
  logoMark: withBase('assets/aistudio/ssc-mobile_fecb52f4.jpg'),
  logoBanner: withBase('assets/aistudio/ssc-mobile_b0849455.webp'),
  heroCarpet: heroCarpetImg,
  heroSofa: heroSofaImg,
  heroTruckMount: heroTruckMountImg,
  serviceCrb: serviceCrbImg,
  serviceRug: serviceRugImg,
} as const;

export const CONTACT_INFO = {
  businessName: 'Super Steam Clean',
  ownerName: 'Jonathan',
  phoneDisplay: '07525 268 117',
  phoneHref: 'tel:+447525268117',
  email: 'info@supersteamclean.co.uk',
  emailHref: 'mailto:info@supersteamclean.co.uk',
  addressLine1: '51 Haden Hill Road',
  addressLine2: 'Halesowen, West Midlands, B63 3NF',
  hours: 'Monday – Sunday, 8:00 AM – 8:00 PM',
  websiteUrl: 'https://www.supersteamclean.co.uk/',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100063480853866#',
} as const;

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaTarget: string;
  secondaryLabel: string;
  secondaryTarget: string;
  image: string;
  imageAlt: string;
  servicePreset?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'truck-mount-carpet',
    eyebrow: 'Halesowen · Birmingham · West Midlands',
    headline: 'Deep truck-mounted carpet cleaning that dries in hours',
    description:
      'High-pressure hot water extraction powered directly from our van leaves wool, synthetic, and heavily trafficked carpets refreshed, residue-free, and typically dry in 2 to 5 hours.',
    ctaLabel: 'Request Free Quote',
    ctaTarget: '#quote',
    secondaryLabel: 'Call 07525 268 117',
    secondaryTarget: CONTACT_INFO.phoneHref,
    image: BRAND_ASSETS.heroCarpet,
    imageAlt: 'Freshly steam-cleaned plush cream wool carpet with stainless extraction wand and delicate steam',
    servicePreset: 'Deep Carpet Cleaning',
  },
  {
    id: 'upholstery-sofa',
    eyebrow: 'NCCA-Aligned Low-Moisture Methods',
    headline: 'Sofas and upholstery restored with gentle precision',
    description:
      'Tailored fabric testing and balanced low-moisture cleaning lift everyday marks, oils, and odours from sofas, armchairs, and delicate furnishings without over-wetting.',
    ctaLabel: 'Book Upholstery Clean',
    ctaTarget: '#quote',
    secondaryLabel: 'Explore Services',
    secondaryTarget: '#services',
    image: BRAND_ASSETS.heroSofa,
    imageAlt: 'Spotless light grey fabric corner sofa in a sunlit British living room after professional cleaning',
    servicePreset: 'Upholstery & Sofa Cleaning',
  },
  {
    id: 'van-powered-system',
    eyebrow: 'No Heavy Machines Carried Through Your Home',
    headline: 'Commercial-grade power stays parked on your driveway',
    description:
      'Our van houses the complete truck-mounted heating, pumping, and vacuum recovery system. Only lightweight solution and extraction hoses enter your property—clean, quiet, and tidy.',
    ctaLabel: 'See the 4-Step Process',
    ctaTarget: '#process',
    secondaryLabel: 'Request Free Quote',
    secondaryTarget: '#quote',
    image: BRAND_ASSETS.heroTruckMount,
    imageAlt: 'White service van parked on a UK brick driveway showing a stainless steel truck-mounted cleaning unit',
    servicePreset: 'Deep Carpet Cleaning',
  },
];

export type ServiceCategory = 'all' | 'domestic' | 'specialist' | 'commercial';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  summary: string;
  fullDescription: string;
  dryingTime: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'carpet-cleaning',
    index: '01',
    title: 'Deep Carpet Cleaning',
    category: 'domestic',
    featured: true,
    summary:
      'Domestic and commercial textile flooring cleaned with van-mounted hot water extraction and CRB pile agitation.',
    fullDescription:
      'Suitable for wool, natural, and synthetic carpets across living rooms, stairs, landings, and bedrooms. We remove dry grit first, apply fibre-balanced pre-spray, agitate deeply with counter-rotating brushes, and extract thoroughly from our truck-mount unit.',
    dryingTime: '2–5 hours',
    highlights: [
      'Dual-motor commercial dry vacuuming before wet work begins',
      'Fibre-safe balanced solutions with zero sticky chemical residue',
      'Van-based hot water extraction keeps heavy equipment outdoors',
      'Furniture pads and careful edge detailing throughout',
    ],
    image: BRAND_ASSETS.heroCarpet,
    imageAlt: 'Chrome steam extraction wand cleaning plush cream carpet in bright living room',
  },
  {
    id: 'upholstery-cleaning',
    index: '02',
    title: 'Upholstery & Sofa Cleaning',
    category: 'domestic',
    summary:
      'Low-moisture sofa, armchair, and dining chair cleaning following National Carpet Cleaners Association (NCCA) guidelines.',
    fullDescription:
      'Every piece of furniture is inspected and dye-tested prior to treatment. Controlled low-moisture rinsing extracts body oils, food marks, and pet hair while protecting cushion cores and delicate woven or velvet fabrics.',
    dryingTime: '2–4 hours',
    highlights: [
      'Pre-clean fibre identification and colourfastness checks',
      'Low-moisture extraction suited to delicate fabrics',
      'Removes built-up oils, scuffs, and household odours',
      'Safe for homes with young children and pets',
    ],
    image: BRAND_ASSETS.heroSofa,
    imageAlt: 'Freshly cleaned modern woven grey corner sofa in natural daylight',
  },
  {
    id: 'rug-cleaning',
    index: '03',
    title: 'Oriental & Area Rug Care',
    category: 'specialist',
    summary:
      'Careful fibre-specific restoration for Persian, Oriental, woven wool, and synthetic living room rugs.',
    fullDescription:
      'Sentimental and high-value rugs require gentle handling to preserve dye stability and weave tension. We lift compacted grit, brighten faded patterns, and tidy rug fringes carefully without harsh bleaching agents.',
    dryingTime: '4–6 hours',
    highlights: [
      'Individual dye and backing inspection for Persian & Oriental weaves',
      'Deep dry soil release before controlled moisture cleaning',
      'Gentle fringe brightening and pile grooming',
      'Protects natural wool oils and colour clarity',
    ],
    image: BRAND_ASSETS.serviceRug,
    imageAlt: 'Restored navy, teal, and cream Persian area rug on pale oak floorboards',
  },
  {
    id: 'stain-removal',
    index: '04',
    title: 'Targeted Stain & Odour Removal',
    category: 'specialist',
    summary:
      'Specialist spotting for coffee, wine, muddy footprints, and pet accidents, plus optional stain guard protection.',
    fullDescription:
      'Where a stain is physically removable, our spotting kit applies targeted chemistry matched to the exact spill type—tannin, protein, grease, or dye. Optional fabric protector helps future spills bead on the surface for easier blotting.',
    dryingTime: '1–3 hours',
    highlights: [
      'Dedicated treatments for drink spills, mud, and pet accidents',
      'Honest upfront expectations before work begins',
      'Neutralises deep odours rather than masking them',
      'Optional post-clean stain guard application',
    ],
    image: BRAND_ASSETS.serviceCrb,
    imageAlt: 'Close-up of counter-rotating brush agitator lifting carpet fibres',
  },
  {
    id: 'commercial-cleaning',
    index: '05',
    title: 'Commercial & End-of-Tenancy',
    category: 'commercial',
    featured: true,
    summary:
      'Reliable truck-mounted carpet maintenance for offices, landlords, estate agents, and rental handovers.',
    fullDescription:
      'High-traffic commercial corridors and end-of-tenancy homes benefit from fast turnaround and consistent deep extraction. Flexible 7-day scheduling—including early mornings and weekends—minimises disruption to staff and incoming tenants.',
    dryingTime: '2–5 hours',
    highlights: [
      'Offices, shops, landlords, tenants, and letting agents served',
      'High-output truck-mount suited to large floor areas',
      'Open Monday to Sunday, 8:00 AM – 8:00 PM for flexible access',
      'Clear written estimates for property managers',
    ],
    image: BRAND_ASSETS.heroTruckMount,
    imageAlt: 'Truck-mounted carpet cleaning unit ready inside commercial van',
  },
  {
    id: 'mattress-furnishings',
    index: '06',
    title: 'Mattress & Soft Furnishings',
    category: 'domestic',
    summary:
      'Hygienic steam refreshment for mattresses and household textiles to reduce allergens and freshen bedrooms.',
    fullDescription:
      'We extract embedded dust, dander, and surface marks from mattresses and selected curtains using controlled moisture and hygienic rinses so bedrooms feel crisp and ready the same evening.',
    dryingTime: '3–5 hours',
    highlights: [
      'Targets dust mites, allergens, and stale odours',
      'Controlled moisture ensures rapid same-day drying',
      'Gentle on modern foam, sprung, and natural mattresses',
      'Ideal alongside seasonal bedroom carpet cleaning',
    ],
  },
];

export interface ProcessStep {
  step: string;
  shortTitle: string;
  title: string;
  description: string;
  benefit: string;
  image: string;
  imageAlt: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    shortTitle: 'Vacuum',
    title: 'Dual-motor commercial dry vacuuming',
    description:
      'Often overlooked, thorough dry soil removal lifts around 80% of loose grit, sand, and pet hair deep inside the carpet pile before a single drop of water touches the floor.',
    benefit: 'Prevents dry soil from turning into heavy mud inside the backing.',
    image: BRAND_ASSETS.heroCarpet,
    imageAlt: 'Clean sunlit cream carpet prepared for thorough dry vacuuming and steam cleaning',
  },
  {
    step: '02',
    shortTitle: 'Pre-Spray',
    title: 'Tailored fibre-safe pre-spray',
    description:
      'We select balanced, safe cleaning solutions matched to your exact carpet or fabric type. Pre-spray breaks down traffic-lane grease, spills, and stubborn embedded soils.',
    benefit: 'No sticky chemical residue, colour bleed, or shrinkage risk.',
    image: BRAND_ASSETS.heroSofa,
    imageAlt: 'Bright clean interior textiles treated with safe balanced pre-spray',
  },
  {
    step: '03',
    shortTitle: 'Agitation',
    title: 'Counter-rotating brush (CRB) agitation',
    description:
      'Dual counter-rotating brushes massage the pre-spray right down to the base of the pile, loosening trapped dirt and lifting flattened carpet fibres back upright.',
    benefit: 'Where the visible transformation begins—even before rinsing.',
    image: BRAND_ASSETS.serviceCrb,
    imageAlt: 'Counter-rotating brush carpet agitator lifting and grooming beige wool fibres',
  },
  {
    step: '04',
    shortTitle: 'Extraction',
    title: 'High-power truck-mounted steam extraction',
    description:
      'Powered from our van outside, our extraction wand pumps heated water through the pile and simultaneously recovers suspended dirt and moisture under strong vacuum.',
    benefit: 'Deep hygienic rinse without soaking the underlay—dry in 2–5 hours.',
    image: BRAND_ASSETS.heroTruckMount,
    imageAlt: 'Commercial truck-mounted extraction machine inside white van on residential driveway',
  },
];

export interface Testimonial {
  id: string;
  author: string;
  platform: 'Google Review' | 'Facebook Review';
  context: string;
  quote: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'jessica',
    author: 'Jessica Powell-Murray',
    platform: 'Google Review',
    context: 'Domestic Carpet Cleaning',
    quote:
      'Absolutely amazing! Jonathan has done a wonderful job on our carpets. They are now like new and so fresh. Thank you for an excellent job—we will look no further for our regular carpet cleaning. Highly recommended and super professional.',
    rating: 5,
  },
  {
    id: 'charlotte',
    author: 'Charlotte Gray',
    platform: 'Facebook Review',
    context: 'Family & Pet Carpet Recovery',
    quote:
      'Was contemplating having to change my carpet with 2 small kids and a big dog! Tried using a hire carpet cleaner with no luck, called Jonathan, and my carpet looks brand new. Saved me money and made the house look and smell fresh again.',
    rating: 5,
  },
  {
    id: 'vina',
    author: 'Vina Sylva',
    platform: 'Google Review',
    context: 'Full Home Deep Clean',
    quote:
      'Jonathan was very professional and hard-working. He used high-quality equipment, got behind and under furniture, and quite honestly did the best, most thorough carpet clean I have ever had. Highly recommend.',
    rating: 5,
  },
  {
    id: 'david',
    author: 'David Atton',
    platform: 'Google Review',
    context: 'Stain & Traffic Lane Clean',
    quote:
      'Punctual, polite, and explained every step of the truck-mount process clearly beforehand. Carpets we thought were past saving came up bright and dried far quicker than expected, with fair and honest pricing.',
    rating: 5,
  },
];

export interface ServiceArea {
  name: string;
  region: string;
  note: string;
  isBase?: boolean;
}

export const SERVICE_AREAS: ServiceArea[] = [
  {
    name: 'Halesowen',
    region: 'Home Base · B63',
    note: 'Headquarters on Haden Hill Road, covering Hasbury, Hayley Green, Cradley, and surrounding streets daily.',
    isBase: true,
  },
  {
    name: 'Birmingham',
    region: 'City & Suburbs',
    note: 'Edgbaston, Harborne, Quinton, Moseley, Selly Oak, Bearwood, and central commercial sites.',
  },
  {
    name: 'Dudley',
    region: 'Black Country',
    note: 'Covering Dudley town, Netherton, Kingswinford, Sedgley, Gornal, and Brierley Hill.',
  },
  {
    name: 'Solihull',
    region: 'West Midlands',
    note: 'Full domestic carpet, Persian rug, and low-moisture upholstery care across Solihull and Shirley.',
  },
  {
    name: 'Sandwell',
    region: 'Black Country',
    note: 'Serving Oldbury, Smethwick, West Bromwich, Rowley Regis, Tipton, and Wednesbury.',
  },
  {
    name: 'Stourbridge',
    region: 'Dudley Borough',
    note: 'Regular appointments for wool carpets, sofas, rugs, and end-of-tenancy cleans.',
  },
  {
    name: 'Walsall',
    region: 'West Midlands',
    note: 'Residential and commercial truck-mounted carpet extraction throughout Walsall and Aldridge.',
  },
  {
    name: 'Wolverhampton',
    region: 'Black Country',
    note: 'Domestic homes, landlords, and offices covered with flexible 7-day booking windows.',
  },
  {
    name: 'Sutton Coldfield',
    region: 'North Birmingham',
    note: 'Deep cleaning for larger family homes, stairs, landings, and fine upholstery.',
  },
  {
    name: 'Coventry',
    region: 'Warwickshire Border',
    note: 'Available for full-property deep cleans, commercial contracts, and landlord handovers.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'drying-time',
    question: 'How long will my carpets and sofa take to dry?',
    answer:
      'With our truck-mounted extraction system, carpets typically dry within 2 to 5 hours. Upholstery usually takes 2 to 4 hours. Exact drying times depend on fibre type, pile depth, room warmth, and airflow—cracking a window or running heating lightly speeds things up further.',
  },
  {
    id: 'truck-mount-access',
    question: 'Do you bring heavy machinery inside the house?',
    answer:
      'No. The high-power cleaning machine stays inside our van parked outside on your driveway or street. Only a neat vacuum and heated solution hose runs inside to your rooms, avoiding heavy lifting on stairs or dirty tanks being emptied in your bathroom.',
  },
  {
    id: 'pricing',
    question: 'How are quotes calculated?',
    answer:
      'Every home and fabric is slightly different, so we provide tailored quotes based on room sizes, number of items, fabric type, soiling level, and any specialist stain or odour treatments needed. Phone and online quotes are estimates confirmed upfront before we start work.',
  },
  {
    id: 'stains-pets',
    question: 'Can you remove pet stains, odours, and old drink spills?',
    answer:
      'Our policy is to remove stains wherever it is physically possible to do so safely. We carry dedicated treatments for coffee, tea, wine, mud, and pet accidents, and we will give you honest advice before treating permanently dyed or bleached marks.',
  },
  {
    id: 'safety',
    question: 'Are your cleaning solutions safe for children and pets?',
    answer:
      'Yes. We use professional, fibre-balanced cleaning solutions chosen according to National Carpet Cleaners Association (NCCA) guidelines. Thorough hot-water extraction leaves behind no harsh sticky residue, so floors feel soft and safe once dry.',
  },
  {
    id: 'furniture',
    question: 'Should I move furniture before Jonathan arrives?',
    answer:
      'Please clear small items, breakables, and floor clutter beforehand. Light chairs and small tables can be moved around easily as we clean, and we place protective tabs underneath legs where needed while working carefully around heavier pieces.',
  },
];
