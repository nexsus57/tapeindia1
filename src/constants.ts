
import { Product, Category, Industry, IndustryDetail, Testimonial, NavLinkData } from './types';

export const NAV_LINKS: NavLinkData[] = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Industries', path: '/industries' },
    { name: 'Products', path: '/products' },
    { name: 'Contact', path: '/contact' },
    { name: 'Request a Quote', path: '/request-quote', isButton: true },
];

export const POPULAR_PRODUCT_IDS: string[] = ['ptfe-silicone-adhesive-tape', 'anti-skid-tape', 'silver-tc-reflective-tape', 'bopp-tape', 'vhb-tape'];

export const INDUSTRIES: Industry[] = [
    { 
        id: 'automotive-wire-harness', 
        name: 'Automotive & Wire Harness', 
        subtitle: 'Precision Tapes for Auto Components',
        icon: 'CarIcon',
        gradientClasses: 'from-purple-600 via-purple-700 to-indigo-800',
    },
    { 
        id: 'electrical-electronics', 
        name: 'Electrical & Electronics',
        subtitle: 'Solutions for PCB & EMI Shielding',
        icon: 'CpuIcon',
        gradientClasses: 'from-blue-600 via-blue-700 to-indigo-800',
        highlight: true
    },
    { 
        id: 'hvac-insulation', 
        name: 'HVAC & Insulation',
        subtitle: 'Sealing, Damping & Thermal Control',
        icon: 'WindIcon',
        gradientClasses: 'from-cyan-500 via-cyan-600 to-blue-700',
    },
    { 
        id: 'packaging-logistics', 
        name: 'Packaging & Logistics',
        subtitle: 'Secure Carton Sealing & Bundling',
        icon: 'BoxIcon',
        gradientClasses: 'from-amber-500 via-orange-600 to-red-700',
    },
    { 
        id: 'surface-protection', 
        name: 'Surface Protection',
        subtitle: 'Residue-Free Masking Films',
        icon: 'ShieldIcon',
        gradientClasses: 'from-green-500 via-green-600 to-teal-700',
    },
    { 
        id: 'paper-mills-white-goods', 
        name: 'Paper Mills & White Goods',
        subtitle: 'High-Performance Splicing Tapes',
        icon: 'FileIcon',
        gradientClasses: 'from-slate-500 via-slate-600 to-slate-700',
    },
];

export const INDUSTRIES_DETAILED: IndustryDetail[] = [
  {
    id: 'automotive-wire-harness',
    name: 'Automotive & Wire Harness',
    description: 'Our tapes provide robust solutions for wiring harness bundling, interior assembly, vibration damping, and securing components in the demanding automotive environment.',
    products: [
      'anti-skid-tape', 'pet-double-sided-tape', 'pe-foam-tape', 'vhb-tape', 'tissue-tape', 'fine-line-masking-tape', 'sticky-mat', 'polyester-tape', 'high-temperature-sealing-tape', 'pvc-reflective-tape', 'conductive-grid-tape', 'reflective-yarn-thread', 'glow-in-dark-tape', 'hi-reflective-polyester-fabric', 'hi-reflective-tc-fabric', 'eva-foam-tape', 'air-vent-tape', 'ptfe-coated-fiberglass-fabric-silicone-adhesive', 'pink-rayon-tape', 'yellow-polyester-tape', 'red-polyester-tape', 'pvc-pipe-wrapping-tape-no-adhesive', 'vinyl-heat-transfer-reflective-tape', 'spacer-tapes', 'pvc-pipe-wrapping-tape', 'emi-shielding-tape', 'polyimide-tape', 'esd-floor-marking-tape', 'green-polyester-tape', 'green-polyester-tape-with-liner', 'glass-cloth-tape-fr-grade', 'reflective-piping', 'flame-retardant-reflective-tape', 'masking-tape'
    ]
  },
  {
    id: 'electrical-electronics',
    name: 'Electrical & Electronics',
    description: 'We offer specialized tapes for EMI shielding, PCB assembly, and high-voltage insulation, ensuring reliability and safety in all electronic applications.',
    products: [
      'aluminium-foil-tape', 'kapton-tape', 'emi-shielding-tape', '3m-double-sided-foam-tape', 'conductive-grid-tape', 'polyester-tape', 'silicone-tape', 'heat-transfer-reflective-tape', 'vinyl-heat-transfer-reflective-tape', 'hi-reflective-tc-fabric', 'fiber-glass-cloth-tape', 'polyimide-double-sided-tape', 'polyimide-film-tape', 'acetate-cloth-tape', 'ptfe-coated-fiberglass-fabric-silicone-adhesive', 'ptfe-coated-fiberglass-fabric-silicone-adhesive-liner', 'green-polyester-tape', 'green-polyester-tape-with-liner', 'mica-tape', 'tin-plated-copper-tape', 'acrylic-gel-tape', 'pet-double-sided-tape', 'transfer-tape', 'acrylic-double-sided-tape', 'polyester-double-sided-tape', 'double-sided-thermal-tape', 'polyimide-tape', 'copper-foil-tape', 'thermal-conductive-pads', 'esd-kapton-tape', 'ptfe-coated-fiberglass-fabric-non-adhesive', 'tissue-tape'
    ]
  },
  {
    id: 'hvac-insulation',
    name: 'HVAC & Insulation',
    description: 'From duct sealing and thermal insulation to high-temperature applications, our HVAC tapes ensure efficiency, durability, and a proper seal against air and moisture.',
    products: [
      'aluminium-foil-tape', 'cloth-duct-tape', 'pe-foam-tape', 'acrylic-double-sided-tape', 'masking-tape', 'pe-surface-protection-film', 'flame-retardant-reflective-tape', 'aluminium-foil-scrim-kraft-tape-fsk', 'aluminium-pet-tape-alupet', 'aluminium-butyl-tape', 'pvc-pipe-wrapping-tape', 'nbr-foam-tapes', 'aluminium-glass-tape-fr-grade', 'glass-cloth-tape', 'glass-cloth-tape-fr-grade', 'xlpe-foam-tapes', 'high-temperature-sealing-tape', 'silicone-tape', 'air-vent-tape', 'fiber-glass-cloth-tape', 'ptfe-coated-fiberglass-fabric-non-adhesive', 'ptfe-silicone-adhesive-tape'
    ]
  },
  {
    id: 'packaging-logistics',
    name: 'Packaging & Logistics',
    description: 'Ensure your shipments are secure with our range of packaging tapes, designed for everything from carton sealing and bundling to tamper-proofing and palletizing.',
    products: [
      'bopp-tape', 'paper-tape', 'silver-tc-reflective-tape', 'oxford-reflective-ribbon', 'reflective-piping', 'ordinary-reflective-polyester-fabric', 'double-sided-scrim-tape', 'tamper-proof-security-packing-tape', 'bag-sealing-tape', 'ptfe-coated-fiberglass-fabric-non-adhesive', 'ptfe-coated-fiberglass-fabric-silicone-adhesive', 'ptfe-coated-fiberglass-fabric-silicone-adhesive-liner', 'green-polyester-tape', 'green-polyester-tape-with-liner', 'heavy-duty-anti-skid-tape', 'hot-melt-tissue-tape', 'filament-tapes', 'ez-application-tape', 'kraft-paper-tape', 'reinforcement-kraft-paper-tape', 'water-activated-kraft-paper-tape', 'hazard-tape', 'floor-marking-tape', 'caution-tape', 'barricade-tape', 'nastro-heavy-duty-floor-marking-tape', 'anti-skid-with-centre-glow-tape', 'lohmann-duploflex-tape', 'eva-foam-tape', 'nano-magic-tape', 'anti-skid-tape', 'vhb-tape'
    ]
  },
  {
    id: 'surface-protection',
    name: 'Surface Protection',
    description: 'Our residue-free films and tapes guard sensitive surfaces like polished metals, glass, and laminates against scratches, dirt, and damage during manufacturing, transport, and installation.',
    products: [
      'pe-surface-protection-film', 'powder-coated-tape', 'glass-protection-tape', 'lamination-tape', 'woven-reflective-ribbon', 'ordinary-reflective-polyester-fabric', 'ordinary-reflective-tc-fabric', 'spacer-tapes', 'nastro-heavy-duty-floor-marking-tape', 'photoluminescent-film', 'anti-skid-with-centre-glow-tape', 'green-polyester-tape', 'green-polyester-tape-with-liner', 'glow-in-dark-marking-tapes', 'anti-slip-tape-bath-shower', 'glow-in-dark-tape', 'pvc-reflective-tape', 'silver-tc-reflective-tape', 'heat-transfer-reflective-tape', 'hi-reflective-polyester-fabric', 'hi-reflective-tc-fabric', 'oxford-reflective-ribbon', 'vinyl-heat-transfer-reflective-tape', 'reflective-yarn-thread'
    ]
  },
  {
    id: 'paper-mills-white-goods',
    name: 'Paper Mills & White Goods',
    description: 'We supply high-performance tapes for heavy industry, including paper splicing, cleanroom applications, machinery maintenance, and appliance assembly.',
    products: [
      'acrylic-double-sided-tape', 'ptfe-coated-fiberglass-fabric-non-adhesive', 'tissue-tape', 'silicone-tape', 'vhb-tape', 'polyester-tape', 'transfer-tape', 'kapton-tape', 'anti-static-polyester-tape', 'hi-reflective-tc-fabric', 'ordinary-reflective-tc-fabric', 'ptfe-silicone-adhesive-tape', 'ptfe-coated-fiberglass-fabric-silicone-adhesive-liner', 'double-sided-cloth-tape', 'adhesive-cloth-tape', 'cloth-duct-tape', 'paper-tape', 'sticky-mat', 'nano-magic-tape', 'double-sided-scrim-tape', 'masking-tape'
    ]
  },
];

export const TESTIMONIALS: Testimonial[] = [
    {
        quote: "Tape India's products have been a game-changer for our manufacturing process. The quality is consistently excellent, and their team provides outstanding support.",
        author: "Ravi Kumar",
        company: "Manufacturing Head, AutoPro Components"
    },
    {
        quote: "The reliability of their specialty tapes is unmatched. We trust Tape India for all our critical electronics assembly needs.",
        author: "Priya Sharma",
        company: "Lead Engineer, Circuitronix"
    },
    {
        quote: "Prompt delivery and high-performance packaging tapes have significantly improved our logistics efficiency. A truly dependable partner.",
        author: "Amit Singh",
        company: "Supply Chain Manager, SecurePack Logistics"
    }
];

export const CATEGORIES: Category[] = [
    { id: 'safety-tapes', name: 'Safety Tapes', icon: 'ShieldCheckIcon', subtitle: 'Marking hazards and ensuring high visibility in workplaces.' },
    { id: 'reflective-tapes', name: 'Reflective Tapes', icon: 'SunIcon', subtitle: 'High-visibility solutions to enhance safety in low-light conditions.', description: 'A range of reflective solutions including tapes, threads, and vinyls used to enhance visibility in clothing, signage, traffic cones, and protective gear.' },
    { id: 'double-sided-tapes', name: 'Double Sided Tapes', icon: 'LayersIcon', subtitle: 'Powerful, invisible mounting solutions for a seamless finish.' },
    { id: 'specialty-tapes', name: 'Specialty Tapes', icon: 'SparklesIcon', subtitle: 'Engineered for unique applications with precision performance.' },
    { id: 'teflon-ptfe-tapes', name: 'Teflon & PTFE Tapes', icon: 'SparklesIcon', subtitle: 'High-temperature, non-stick PTFE solutions for industrial use.' },
    { id: 'antistatic-esd-tapes', name: 'Antistatic & ESD Tapes', icon: 'ZapIcon', subtitle: 'Critical protection for sensitive electronic components.' },
];

export const PRODUCTS: Product[] = [
  // 1. Safety Tapes
  { id: 'hazard-tape', name: 'Hazard Tape', shortDescription: 'High-visibility tape for marking hazardous areas and ensuring safety.', description: 'Hazard Warning Tape is designed to bring immediate attention to potential dangers. Its bright, contrasting color pattern is easily recognizable and helps prevent accidents by clearly marking off physical hazards, from protruding equipment to low-hanging objects.', features: ["High-visibility diagonal stripes (e.g., yellow/black)", "Durable vinyl construction resists abrasion and moisture", "Strong adhesive sticks to most clean, dry surfaces", "Easy to apply and remove as needed"], uses: ["Marking hazardous areas and physical obstacles", "Cordoning off construction or maintenance zones", "Identifying pillars, stairs, and low-clearance areas", "Safety marking in warehouses and factories"], category: 'safety-tapes', industries: ['packaging-logistics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/hazardtape.webp'], seo: { title: 'Hazard Warning Tape | High-Visibility Safety Marking', description: 'Mark hazardous areas with our high-visibility Hazard Tape. Durable vinyl with strong adhesive for worksite safety, construction zones, and factory floors.' }, availableColors: [{ name: 'Yellow/Black', colors: ['#FBBF24', '#000000'] }, { name: 'Red/White', colors: ['#EF4444', '#FFFFFF'] }] },
  { 
    id: 'floor-marking-tape', 
    name: 'Floor Marking Tape', 
    shortDescription: 'Durable tape for marking aisles, walkways, and safe zones in industrial environments.', 
    description: "Solid color Floor Marking Tape is a tough, durable solution for organizing work spaces. Made from robust PVC, it withstands foot traffic, pallets, and cleaning, making it a superior alternative to paint. Use it to create clear visual cues for traffic flow, storage zones, and safety equipment locations.", 
    features: ["Heavy-duty PVC material withstands industrial traffic", "Aggressive adhesive ensures long-lasting placement", "Faster and easier to apply than paint", "Available in a range of solid OSHA-compliant colors"], 
    uses: ["Defining pedestrian walkways and forklift traffic lanes", "Marking out storage and pallet locations", "Highlighting safety equipment areas (fire extinguishers, first aid)", "Organizing lean manufacturing and 5S initiatives"], 
    category: 'safety-tapes', 
    industries: ['packaging-logistics'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/floor%20marking%20tape'],
    minOrderQty: '10 Rolls',
    brand: 'Tape India',
    color: 'Yellow, Red, Blue, Green',
    seo: { title: 'Durable Floor Marking Tape | Industrial Aisle & Safety Tape', description: 'Organize your workspace with durable Floor Marking Tape. Ideal for marking aisles, walkways, and storage zones in warehouses. A tough alternative to paint.' },
    availableColors: [{ name: 'Red', colors: ['#EF4444'] }, { name: 'Orange', colors: ['#F97316'] }, { name: 'Yellow', colors: ['#FBBF24'] }, { name: 'Green', colors: ['#22C55E'] }, { name: 'Blue', colors: ['#3B82F6'] }, { name: 'Black', colors: ['#000000'] }, { name: 'White', colors: ['#FFFFFF'] }, { name: 'Black/White', colors: ['#000000', '#FFFFFF'] }, { name: 'Yellow/Black', colors: ['#FBBF24', '#000000'] }, { name: 'Red/White', colors: ['#EF4444', '#FFFFFF'] }]
  },
  { id: 'anti-skid-tape', name: 'Anti-Skid Tape', shortDescription: 'Provides a high-traction surface to prevent slips and falls on stairs, ramps, and floors.', description: "Anti-Skid Tape features a durable, mineral-coated surface that provides excellent grip even when wet or oily. It's a simple and effective way to improve safety on stairs, ramps, ladders, and any other surface where slips are a concern.", features: ["High-traction, mineral-coated surface", "Waterproof and weather-resistant for indoor/outdoor use", "Strong, long-lasting adhesive bond", "Easy peel-and-stick application"], uses: ["Stair treads, ramps, and walkways", "Ladders and scaffolding", "Loading docks and warehouse floors", "Boat decks and recreational vehicles"], category: 'safety-tapes', industries: ['packaging-logistics', 'automotive-wire-harness'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/coloured-anti-slip-tape.webp'], seo: { title: 'Anti-Skid Tape for Stairs & Floors | High Traction Safety', description: 'Prevent slips and falls with our high-traction Anti-Skid Tape. Its durable, mineral-coated surface provides excellent grip on stairs, ramps, and wet floors.' }, availableColors: [{ name: 'Black', colors: ['#000000'] }, { name: 'Red', colors: ['#EF4444'] }, { name: 'Blue', colors: ['#3B82F6'] }, { name: 'Brown', colors: ['#78350F'] }, { name: 'Grey', colors: ['#6B7280'] }, { name: 'Yellow', colors: ['#FBBF24'] }, { name: 'Yellow/Black', colors: ['#FBBF24', '#000000'] }, { name: 'Transparent', colors: ['transparent'] }] },
  { id: 'caution-tape', name: 'Caution Tape', shortDescription: 'Non-adhesive tape for cordoning off restricted or hazardous areas.', description: "This lightweight, non-adhesive polyethylene tape is used to create a quick visual barrier. Its bold lettering and bright color clearly communicate a warning message, making it ideal for temporarily restricting access to unsafe areas.", features: ["Bold, easy-to-read lettering (e.g., 'CAUTION')", "Bright, high-visibility yellow color", "Durable polyethylene is weather resistant", "Non-adhesive for easy tie-off application and removal"], uses: ["Securing accident scenes or spills", "Restricting access during cleaning or maintenance", "Marking off temporary hazards at events or worksites", "General crowd control"], category: 'safety-tapes', industries: ['packaging-logistics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/caution%20tape.webp'], seo: { title: 'Caution Tape | Non-Adhesive Hazard Barrier Tape', description: 'Quickly create a visual barrier with our non-adhesive Caution Tape. Ideal for cordoning off restricted or hazardous areas at worksites, events, or spill scenes.' }, availableColors: [{ name: 'Red', colors: ['#EF4444'] }, { name: 'Yellow', colors: ['#FBBF24'] }, { name: 'Black', colors: ['#000000'] }], customizable: true },
  { id: 'barricade-tape', name: 'Barricade Tape', shortDescription: 'Strong, weather-resistant tape for creating visible barricades at work sites.', description: "A strong, non-adhesive polyethylene tape used to create highly visible warnings and barricades for crowd control and identifying hazardous zones. It's weather-resistant and remains flexible in cold climates.", features: ["High-strength polyethylene material", "Bright colors (e.g., Red/White, Yellow/Black)", "Bold, printed legends like 'DANGER'", "Weather-resistant for outdoor use"], uses: ["Law enforcement and fire departments for scene control", "Construction sites to block off hazardous areas", "Public events for directing foot traffic", "Utility work and road maintenance warnings"], category: 'safety-tapes', industries: ['packaging-logistics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/barricade%20tape.webp'], seo: { title: 'Durable Barricade Tape | Construction & Safety Barricades', description: 'Create highly visible barricades with our strong, weather-resistant Barricade Tape. Perfect for construction sites, crowd control, and emergency services.' }, availableColors: [{ name: 'Red/White', colors: ['#EF4444', '#FFFFFF'] }, { name: 'Yellow/Black', colors: ['#FBBF24', '#000000'] }], customizable: true },
  { id: 'tamper-proof-security-packing-tape', name: 'Tamper Proof / Security Packing Tape', shortDescription: 'Void-revealing tape that shows signs of tampering to protect packaging integrity.', description: "Protect high-value shipments with our Tamper-Proof Security Tape. This advanced tape provides a strong adhesive seal while leaving a clear, irreversible 'VOID' or 'OPENED' message on the surface if peeled back. It's a critical tool for deterring theft, ensuring package integrity, and providing peace of mind for sensitive goods during transit.", features: ["Leaves VOID message when removed", "Strong adhesive seal", "Custom branding possible", "Enhances package security"], uses: ["Export packaging", "Securing electronic goods", "Protecting sensitive documents", "Pharmaceutical packaging"], category: 'safety-tapes', industries: ['packaging-logistics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/tamper-proof-tape-1.webp'], seo: { title: 'Tamper Proof Security Tape | Void Packing Tape', description: 'Protect your shipments with our Tamper Proof Security Tape. This tape leaves a "VOID" message upon removal, providing clear evidence of tampering.' }, availableColors: [{ name: 'Red', colors: ['#EF4444'] }], customizable: true },
  { id: 'nastro-heavy-duty-floor-marking-tape', name: 'Nastro Heavy Duty Floor Marking Tape', shortDescription: 'Durable tape for marking pathways and hazard zones in industrial facilities.', description: "Engineered for high-traffic industrial environments, Nastro Heavy Duty Floor Marking Tape is a superior alternative to paint. Its thick, tough PVC backing resists abrasion from forklifts, pallets, and heavy foot traffic, while its powerful adhesive ensures it stays put. Ideal for 5S implementation, lean manufacturing, and creating clear visual cues for safety and organization.", features: ["High visibility and scuff resistance", "Long-lasting adhesion to concrete and other floors", "Resistant to abrasion and chemicals", "Easy peel-off application without residue"], uses: ["Warehouse aisle marking", "Defining equipment and storage zones", "Highlighting safety lanes and emergency exits", "Floor marking for social distancing"], category: 'safety-tapes', industries: ['packaging-logistics', 'surface-protection'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/nastro%20heavy%20duty%20floor%20marking.webp'], seo: { title: 'Nastro Heavy Duty Floor Marking Tape | Industrial Tape', description: 'Mark warehouse aisles and safety zones with Nastro Heavy Duty Floor Marking Tape. This durable, abrasion-resistant tape offers long-lasting adhesion for industrial use.' }, availableColors: [{ name: 'Yellow', colors: ['#FBBF24'] }] },
  { id: 'glow-in-dark-tape', name: 'Glow In The Dark Tape', shortDescription: 'Photoluminescent tape that absorbs light and glows in darkness for safety path marking.', description: 'Also known as photoluminescent tape, this tape charges with ambient light and glows brightly in a blackout, providing a clear, visible pathway for egress during power outages or emergencies. It\'s a non-electric safety solution.', features: ['Charges in natural or artificial light', 'Long-lasting glow after exposure', 'Durable adhesive for floors, walls, and stairs', 'Non-toxic and non-radioactive'], uses: ['Marking escape routes and stairways', 'Outlining door frames and emergency exits', 'Highlighting fire extinguishers and safety equipment', 'Theatrical and decorative effects'], category: 'safety-tapes', industries: ['surface-protection', 'automotive-wire-harness'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/glowindark.webp'], seo: { title: 'Glow In The Dark Tape | Photoluminescent Safety Tape', description: 'Ensure safety during power outages with our Glow In The Dark Tape. This photoluminescent tape charges with ambient light to mark escape routes and emergency exits.' } },
  { id: 'photoluminescent-film', name: 'Photoluminescent Film', shortDescription: 'A flexible, self-adhesive film that glows in the dark for safety signage and markings.', description: 'Our photoluminescent vinyl film absorbs light and glows brightly in total darkness. It is ideal for printing safety signage like exit signs, fire equipment markers, and evacuation plans, providing a reliable light source during emergencies.', features: ['High-glow intensity and duration', 'Self-adhesive for easy application', 'Can be printed on with solvent/eco-solvent inks', 'Flexible vinyl conforms to surfaces'], uses: ['Emergency exit and safety signs', 'Marking low-level egress pathways', 'Directional markers in buildings', 'Labels for safety equipment'], category: 'safety-tapes', industries: ['surface-protection'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/Photoluminescent%20Film.webp'], seo: { title: 'Photoluminescent Film | Glow in the Dark Signage Vinyl', description: 'Create reliable glow-in-the-dark safety signs with our Photoluminescent Film. This flexible, self-adhesive vinyl is printable and ideal for emergency egress markings.' } },
  { id: 'anti-skid-with-centre-glow-tape', name: 'Anti-Skid Tape with Centre Glow', shortDescription: 'High-traction anti-skid tape with a central photoluminescent strip for visibility in the dark.', description: 'This safety tape combines two critical functions: a high-traction, mineral-coated surface to prevent slips, and a central photoluminescent strip that charges with ambient light to provide a clear, visible guide in darkness or power outages. It is an essential safety solution for emergency egress routes.', features: ['Combines slip resistance with glow-in-the-dark guidance', 'Mineral-coated high-traction surface', 'Glow strip charges with ambient light', 'Ideal for emergency egress routes'], uses: ['Stair nosings in emergency stairwells', 'Ramps and walkways in dark areas', 'Factory floors and loading docks', 'Marine and offshore platforms'], category: 'safety-tapes', industries: ['packaging-logistics', 'surface-protection'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/anti%20skid%20glow%20in%20dark.webp'], seo: { title: 'Anti-Skid Tape with Center Glow Strip | Safety Tape', description: 'Enhance safety with our Anti-Skid Tape featuring a glow-in-the-dark center strip. Provides high traction and visibility for stairs and walkways in emergencies.' } },

  // 2. Reflective Tapes
  { 
    id: 'pvc-reflective-tape', 
    name: 'PVC Reflective Tape', 
    shortDescription: 'Enhances visibility in low-light conditions for vehicles, equipment, and personnel.', 
    description: "This tape uses a honeycomb or glass bead pattern to reflect light back towards its source, dramatically increasing nighttime visibility. It's an essential safety feature for vehicles, trailers, gate arms, and any object that needs to be seen in the dark.", 
    features: ["High-intensity retro-reflective properties", "Weather-resistant and durable for outdoor use", "Strong adhesive for permanent application", "Available in multiple colors"], 
    uses: ["Vehicle conspicuity (trucks, trailers, bikes)", "Marking posts, poles, and gate arms", "Enhancing visibility of safety helmets and clothing", "Outlining walkways and emergency exits"], 
    category: 'reflective-tapes', 
    industries: ['surface-protection', 'automotive-wire-harness'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/pvc%20reflective%20tape.webp'], 
    minOrderQty: '5 Rolls', 
    brand: 'Tape India', 
    color: 'Red/White, Yellow/Black',
    seo: { title: 'PVC Reflective Tape for Vehicles & Safety | High Visibility', description: 'Enhance nighttime safety with PVC Reflective Tape. This high-intensity tape is perfect for vehicles, trailers, and personnel for superior visibility in low-light.' },
    availableColors: [{ name: 'White', colors: ['#FFFFFF'] }, { name: 'Red', colors: ['#EF4444'] }, { name: 'Yellow', colors: ['#FBBF24'] }, { name: 'Blue', colors: ['#3B82F6'] }, { name: 'Green', colors: ['#22C55E'] }]
  },
  { 
    id: 'silver-tc-reflective-tape', 
    name: 'Silver T/C Reflective Tape', 
    shortDescription: 'A silver-tone reflective tape with a polyester-cotton (T/C) base and glass bead coating for maximum reflectivity.', 
    description: 'This sew-on reflective tape features a comfortable yet durable polyester-cotton (T/C) backing, making it ideal for garments that require both high visibility and regular washing. The glass bead coating ensures brilliant reflectivity for safety in low-light conditions.',
    features: ['High-reflectivity silver finish', 'Durable T/C (polyester-cotton) backing', 'Sew-on application for garments', 'Washable and long-lasting'],
    uses: ['Safety vests and jackets', 'Workwear and uniforms', 'Sportswear and accessories', 'Children\'s clothing'],
    category: 'reflective-tapes', 
    industries: ['surface-protection', 'packaging-logistics'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/silver%20tc.webp'],
    seo: { title: 'Silver T/C Reflective Tape | Sew-On High Visibility Tape', description: 'Our Silver T/C Reflective Tape is a durable, sew-on solution for safety vests, workwear, and sportswear. Features a polyester-cotton base for comfort.' }
  },
  { 
    id: 'heat-transfer-reflective-tape', 
    name: 'Heat Transfer Reflective Tape', 
    shortDescription: 'A vinyl-based reflective film for heat pressing onto garments and soft surfaces.', 
    description: 'This reflective film is designed for easy application onto textiles using a standard heat press. Its polyurethane base allows it to stretch with the fabric, providing a durable and comfortable reflective marking that lasts through many wash cycles.',
    features: ['Easy application with a heat press', 'Stretches with fabric', 'Excellent reflective properties', 'Durable through many wash cycles'],
    uses: ['Custom sportswear and t-shirts', 'Branding on bags and hats', 'Safety logos on workwear', 'Decorative reflective designs'],
    category: 'reflective-tapes', 
    industries: ['surface-protection', 'electrical-electronics'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/heattransfer.webp'],
    seo: { title: 'Heat Transfer Reflective Tape | Iron-On Reflective Film', description: 'Easily add visibility to garments with our Heat Transfer Reflective Tape. This iron-on film is perfect for sportswear, workwear, and custom designs.' }
  },
    { 
    id: 'vinyl-heat-transfer-reflective-tape', 
    name: 'Vinyl Heat Transfer Reflective Film', 
    shortDescription: 'High-quality reflective vinyl designed for plotter cutting and heat transfer onto apparel.', 
    description: 'Our premium reflective heat transfer vinyl (HTV) is engineered for use with vinyl plotters, allowing for intricate custom designs and lettering. It features an easy-to-weed carrier and provides brilliant retro-reflectivity on sportswear, fashion apparel, and safety gear.',
    features: ['Plotter-friendly for custom designs', 'Excellent wash durability', 'Brilliant retro-reflectivity', 'Smooth, easy-to-weed carrier'],
    uses: ['Custom logos for sportswear', 'Safety lettering on uniforms', 'Creative designs for fashion apparel', 'Bike and running gear'],
    category: 'reflective-tapes', 
    industries: ['surface-protection', 'electrical-electronics', 'automotive-wire-harness'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/Heat-Transfer-Reflective-Vinyl-Film-Tape-Heat-Transfer-Segmented-Reflective-Tape.webp'],
    seo: { title: 'Reflective Heat Transfer Vinyl (HTV) | Plotter-Cuttable', description: 'Create custom reflective designs with our heat transfer vinyl. This plotter-cuttable HTV is easy to weed and provides excellent visibility on apparel.' }
  },
  { 
    id: 'reflective-yarn-thread', 
    name: 'Reflective Yarn / Thread', 
    shortDescription: 'A fine, high-visibility thread made with reflective properties for weaving, embroidery, or stitching applications.', 
    description: 'Incorporate safety directly into your textiles with our reflective thread. This versatile yarn can be used in sewing, knitting, or embroidery machines to add a reflective element to any fabric, enhancing visibility without adding bulk.',
    features: ['Integrates reflectivity directly into textiles', 'Soft and flexible for machine or hand sewing', 'Durable and washable', 'Available in various thicknesses'],
    uses: ['Embroidery on hats and jackets', 'Weaving into fabrics for safety apparel', 'Decorative topstitching on garments', 'Knitting into hats, scarves, and gloves'],
    category: 'reflective-tapes', 
    industries: ['surface-protection', 'automotive-wire-harness'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/grey-reflective-yarn-2-0-mm-double-side-500x500%20(1).webp'],
    seo: { title: 'Reflective Yarn & Thread for Sewing & Embroidery', description: 'Add visibility directly into your textiles with our Reflective Thread. Perfect for sewing, embroidery, and knitting applications on safety gear and apparel.' }
  },
  { 
    id: 'flame-retardant-reflective-tape', 
    name: 'Flame Retardant Reflective Tape', 
    shortDescription: 'Reflective tape engineered with flame retardant properties for safety apparel in high-risk environments.', 
    description: 'This high-performance reflective tape is specially treated to be flame retardant, making it an essential component for safety apparel used in environments with fire or spark hazards. It combines high visibility with critical protection.',
    features: ['Meets flame retardant safety standards', 'High-intensity reflection for visibility', 'Durable construction for industrial workwear', 'Sew-on application'],
    uses: ['Firefighter turnout gear', 'Industrial workwear for oil & gas, welding', 'Electrical utility safety clothing', 'High-risk environment uniforms'],
    category: 'reflective-tapes', 
    industries: ['automotive-wire-harness', 'hvac-insulation'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/material-fr-reflective-tape-all%20(1).webp'],
    seo: { title: 'Flame Retardant (FR) Reflective Tape for Safety Apparel', description: 'Our FR Reflective Tape combines high visibility with flame retardant properties, making it essential for safety gear in high-risk industries like firefighting.' }
  },
  { 
    id: 'hi-reflective-polyester-fabric', 
    name: 'Hi-Reflective Polyester Fabric', 
    shortDescription: 'A fabric made entirely of high-visibility polyester with a reflective coating.', 
    description: 'This lightweight and durable fabric features a bright, reflective coating on a 100% polyester base. It can be easily cut and sewn to create full garments or panels for safety vests, backpacks, and outdoor gear, offering 360-degree visibility.',
    features: ['100% polyester fabric base', 'High-gloss reflective surface', 'Lightweight and durable', 'Can be cut and sewn like regular fabric'],
    uses: ['Manufacturing of safety vests', 'Panels on backpacks and bags', 'Decorative and safety patches', 'Outdoor gear and apparel'],
    category: 'reflective-tapes', 
    industries: ['surface-protection', 'automotive-wire-harness'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/high%20reflective%20polyester.webp'],
    seo: { title: 'High-Reflective Polyester Fabric for Safety Vests & Gear', description: 'Create high-visibility apparel with our Reflective Polyester Fabric. This lightweight, sewable material is perfect for safety vests, bags, and outdoor gear.' }
  },
  { 
    id: 'hi-reflective-tc-fabric', 
    name: 'Hi-Reflective T/C Fabric', 
    shortDescription: 'Polyester-cotton blend fabric with a highly reflective surface for durable workwear.', 
    description: 'Combining the comfort of cotton with the durability of polyester, our T/C reflective fabric is the ideal choice for creating comfortable yet rugged workwear. The highly reflective surface ensures workers are seen in low-light conditions, and the fabric withstands industrial laundering.',
    features: ['Comfortable and breathable T/C blend', 'Excellent reflectivity for low-light safety', 'Durable for industrial laundry', 'Ideal for sew-on applications'],
    uses: ['Workwear trousers and jackets', 'Uniforms for transport and construction workers', 'Durable safety vests', 'Children\'s playwear'],
    category: 'reflective-tapes', 
    industries: ['surface-protection', 'automotive-wire-harness', 'electrical-electronics', 'paper-mills-white-goods'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/hipoloyster.webp'],
    seo: { title: 'High-Reflective T/C Fabric | Durable Reflective Workwear', description: 'A durable and comfortable polyester-cotton blend reflective fabric ideal for creating high-visibility workwear that stands up to industrial laundering.' }
  },
  { 
    id: 'oxford-reflective-ribbon', 
    name: 'Oxford Reflective Ribbon', 
    shortDescription: 'Durable reflective ribbon made from Oxford fabric, ideal for sewing onto outdoor gear.', 
    description: 'Made from tough, weather-resistant Oxford fabric with a central reflective stripe, this ribbon is designed to add durability and visibility to outdoor equipment. It is perfect for reinforcing seams or creating loops and straps on bags and jackets.',
    features: ['Strong and durable Oxford fabric base', 'High visibility reflective stripe', 'Weather-resistant for outdoor use', 'Ideal for reinforcing seams'],
    uses: ['Trim on backpacks and jackets', 'Safety straps on bags', 'Pet collars and leashes', 'Outdoor equipment'],
    category: 'reflective-tapes', 
    industries: ['surface-protection', 'packaging-logistics'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/oxfordrefle.webp'],
    seo: { title: 'Oxford Reflective Ribbon | Durable Reflective Trim for Gear', description: 'Add visibility and strength to outdoor gear with our Oxford Reflective Ribbon. This durable, sewable trim is perfect for backpacks, jackets, and pet accessories.' }
  },
  { 
    id: 'reflective-piping', 
    name: 'Reflective Piping', 
    shortDescription: 'Reflective cord-edge tape used to define seams and add visibility to garments.', 
    description: 'Reflective piping is sewn into the seams of garments and accessories to provide a clean, defined edge that also enhances visibility. Its flexibility allows it to follow contours easily, making it a stylish and functional addition to any product.',
    features: ['Adds a defined, reflective edge to seams', 'Flexible and easy to sew', 'Enhances product design and safety', 'Durable for regular wear'],
    uses: ['Seams on sportswear and jackets', 'Outlining on bags and backpacks', 'Upholstery and footwear design', 'Safety apparel'],
    category: 'reflective-tapes', 
    industries: ['automotive-wire-harness', 'packaging-logistics'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/grey-reflective-piping.webp'],
    seo: { title: 'Reflective Piping | Reflective Seam Trim for Apparel', description: 'Define seams and add visibility with our flexible Reflective Piping. This sew-in corded trim is perfect for adding a stylish safety element to garments and bags.' }
  },
  { 
    id: 'ordinary-reflective-polyester-fabric', 
    name: 'Ordinary Reflective Polyester Fabric', 
    shortDescription: 'Standard-grade reflective polyester fabric for general safety and novelty applications.', 
    description: 'A cost-effective solution for applications requiring basic reflectivity. This 100% polyester fabric has a standard reflective coating suitable for novelty items, costumes, and low-intensity safety applications where high-performance certification is not required.',
    features: ['Economical reflective solution', '100% polyester base', 'Easy to cut and sew', 'Good for crafting and novelty use'],
    uses: ['Costumes and decorative apparel', 'Craft projects', 'Bags and accessories', 'Low-light visibility for casual use'],
    category: 'reflective-tapes', 
    industries: ['surface-protection', 'packaging-logistics'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/ordinary%20polyster%20fabric.webp'],
    seo: { title: 'Standard Reflective Polyester Fabric | Economical Safety', description: 'Our ordinary-grade reflective polyester fabric is a cost-effective choice for crafts, costumes, and general low-light visibility applications.' }
  },
  { 
    id: 'woven-reflective-ribbon', 
    name: 'Woven Reflective Ribbon', 
    shortDescription: 'A versatile woven ribbon with a reflective yarn integrated directly into the fabric.', 
    description: 'This ribbon features a reflective thread woven directly into its structure, providing a durable and flexible reflective solution. Unlike printed ribbons, the reflectivity is part of the fabric itself, ensuring it won\'t crack or peel with use.',
    features: ['Reflective element is woven in, not printed', 'Highly flexible and durable', 'Washable', 'Soft hand feel'],
    uses: ['Drawstrings on bags and hoodies', 'Shoelaces', 'Decorative trim on apparel', 'Pet leashes'],
    category: 'reflective-tapes', 
    industries: ['surface-protection'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/woven'],
    seo: { title: 'Woven Reflective Ribbon with Integrated Reflective Yarn', description: 'Durable and flexible woven ribbon with a reflective yarn integrated into the fabric. Ideal for shoelaces, drawstrings, and apparel trim.' }
  },
  { 
    id: 'ordinary-reflective-tc-fabric', 
    name: 'Ordinary Reflective T/C Fabric', 
    shortDescription: 'A standard-grade polyester-cotton blend fabric with reflective properties.', 
    description: 'This fabric offers the comfort of a T/C blend with standard-grade reflectivity. It\'s a practical choice for workwear and apparel where basic visibility and comfort are needed, but high-performance certification is not a primary requirement.',
    features: ['Comfortable polyester-cotton blend', 'Standard-grade reflectivity', 'Durable and breathable', 'Cost-effective choice for basic workwear'],
    uses: ['Basic work uniforms', 'Lining for jackets and bags', 'Utility apparel', 'Children\'s play clothes'],
    category: 'reflective-tapes', 
    industries: ['surface-protection', 'paper-mills-white-goods'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/silver%20tc.webp'],
    seo: { title: 'Standard Reflective T/C Fabric | Economical Workwear', description: 'A comfortable and cost-effective polyester-cotton blend fabric with standard reflectivity, suitable for basic workwear and utility apparel.' }
  },

  // 3. Double-Sided Tapes
  { id: '3m-double-sided-foam-tape', name: '3M Double Sided Foam Tape', shortDescription: 'High-strength foam tape for bonding and mounting applications.', description: '3M Double Sided Foam Tapes are known for their high strength and durability. The conformable foam carrier fills gaps and helps bond irregular surfaces, providing a strong, permanent seal against weather, moisture, and vibration.', features: ["High-strength acrylic adhesive", "Conformable foam carrier", "Excellent for outdoor applications", "Bonds to a wide variety of substrates"], uses: ["Mounting automotive trim and emblems", "Signage and nameplate mounting", "Appliance and electronics assembly", "General industrial bonding"], category: 'double-sided-tapes', industries: ['electrical-electronics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/3M%20Foam%20foam%20tape'], seo: { title: '3M Double Sided Foam Tape | High-Strength Mounting Tape', description: 'High-performance 3M Double Sided Foam Tape for permanent bonding and mounting. Ideal for automotive, signage, and industrial assembly applications.' } },
  { id: 'tissue-tape', name: 'Tissue Tape', shortDescription: 'A versatile, general-purpose double-sided tape with a tissue carrier.', description: 'Double-sided tissue tape features a non-woven tissue carrier coated with adhesive on both sides. It is known for its excellent tack and conformability, making it ideal for a wide range of lightweight mounting and joining applications.', features: ["Non-woven tissue carrier", "High initial tack", "Conforms well to irregular surfaces", "Easy to tear by hand"], uses: ["Splicing paper, films, and foils", "Lamination and mounting of lightweight materials", "General office and craft applications", "Securing promotional materials"], category: 'double-sided-tapes', industries: ['electrical-electronics', 'automotive-wire-harness', 'paper-mills-white-goods'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/tissue%20tape.webp'], seo: { title: 'Double Sided Tissue Tape | General Purpose Adhesive Tape', description: 'Versatile double-sided tissue tape for lightweight mounting, splicing, and general bonding applications. Offers high tack and easy hand-tearability.' } },
  { id: 'polyester-double-sided-tape', name: 'Polyester Double Sided Tape', shortDescription: 'A thin, high-strength tape with a polyester film carrier for demanding applications.', description: 'This tape uses a strong, dimensionally stable polyester (PET) film as a carrier. It offers excellent resistance to temperature, chemicals, and UV light, making it suitable for demanding bonding applications where a thin profile is required.', features: ["Thin but strong polyester film carrier", "High temperature and chemical resistance", "Dimensionally stable", "Provides a clean, professional bond line"], uses: ["Splicing films in industrial processes", "Laminating graphics and nameplates", "Mounting electronic components", "Automotive interior trim"], category: 'double-sided-tapes', industries: ['electrical-electronics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/polyester%20double%20side.webp'], seo: { title: 'Polyester Double Sided Tape | Thin High-Strength Bonding', description: 'A thin, high-strength double-sided tape with a polyester carrier, ideal for electronics, automotive, and demanding industrial splicing and mounting.' } },
  { id: 'vhb-tape', name: 'VHB Tape', shortDescription: 'Very High Bond tape that can replace mechanical fasteners like rivets and screws.', description: '3M™ VHB™ Tapes are a family of high-strength, double-sided acrylic foam tapes. They create a virtually indestructible bond that can replace traditional mechanical fasteners. This tape offers excellent durability, weather resistance, and a clean, smooth appearance.', features: ["Can replace rivets, spot welds, and screws", "Durable, viscoelastic acrylic foam", "Absorbs shock and distributes stress", "Creates a permanent, waterproof seal"], uses: ["Architectural panel and sign bonding", "Vehicle assembly (body side moldings, trim)", "Electronics enclosure assembly", "Window and door manufacturing"], category: 'double-sided-tapes', industries: ['packaging-logistics', 'automotive-wire-harness', 'paper-mills-white-goods'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/vhb%20tape.webp'], seo: { title: '3M VHB Tape | High-Strength Bonding & Mounting Tape', description: 'Replace mechanical fasteners with 3M™ VHB™ Tape. This high-strength acrylic foam tape provides a durable, weatherproof bond for construction and automotive.' } },
  { id: 'lohmann-duploflex-tape', name: 'Lohmann Duploflex Tape', shortDescription: 'High-performance foam tapes for flexographic printing plate mounting.', description: 'Lohmann Duploflex® tapes are the industry standard for mounting printing plates onto cylinders and sleeves in flexographic printing. They provide the perfect balance of adhesion, compressibility, and resilience to ensure high-quality print results at high speeds.', features: ["Specifically designed for flexographic printing", "Range of foam densities for different print jobs", "Excellent plate and cylinder adhesion", "Clean removal without residue"], uses: ["Mounting photopolymer plates in flexo printing", "Wide-web and narrow-web printing applications", "Corrugated and flexible packaging printing", "Label printing"], category: 'double-sided-tapes', industries: ['packaging-logistics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/lohman.webp'], seo: { title: 'Lohmann Duploflex Plate Mounting Tape for Flexo Printing', description: 'Optimize your flexographic printing with Lohmann Duploflex® tapes. These high-performance foam tapes ensure precise plate mounting and superior print quality.' } },
  { id: 'pe-foam-tape', name: 'PE Foam Tape', shortDescription: 'A conformable, closed-cell polyethylene foam tape for sealing, mounting, and cushioning.', description: 'This double-sided tape features a closed-cell polyethylene foam carrier that provides excellent conformability and cushioning. It effectively seals against dust, moisture, and light, and is a cost-effective choice for general mounting applications.', features: ["Closed-cell PE foam carrier", "Good sealing and cushioning properties", "Conformable to irregular surfaces", "Available in various thicknesses and densities"], uses: ["General purpose mounting and bonding", "Sealing gaskets for windows and doors", "Vibration damping in appliances", "Automotive trim attachment"], category: 'double-sided-tapes', industries: ['automotive-wire-harness', 'hvac-insulation'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/pe%20foam%20tape.webp'], seo: { title: 'Double Sided PE Foam Tape | Mounting & Sealing Tape', description: 'Our double-sided PE foam tape is a conformable solution for mounting, sealing, and cushioning. Ideal for gaskets, general bonding, and vibration damping.' } },
  { id: 'pet-double-sided-tape', name: 'PET Double Sided Tape', shortDescription: 'A thin, durable polyester tape for reliable bonding in electronics and automotive applications.', description: 'PET (Polyethylene Terephthalate) Double Sided Tape features a thin yet strong polyester carrier, making it dimensionally stable and resistant to high temperatures. It is ideal for laminating foams, bonding plastic parts, and mounting components where a thin but powerful bond is required.', features: ['Thin and strong PET carrier', 'Excellent temperature resistance', 'Dimensionally stable for die-cutting', 'High initial tack and shear strength'], uses: ['Mounting ABS plastic parts in the automotive industry', 'Laminating foams and fabrics', 'Splicing films and papers', 'Electronics assembly (e.g., mobile phone components)'], category: 'double-sided-tapes', industries: ['electrical-electronics', 'automotive-wire-harness'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/pet%20double%20sided%20tape.webp'], seo: { title: 'PET Double Sided Tape | Thin Polyester Bonding Tape', description: 'A thin and durable PET double-sided tape for reliable bonding in electronics, automotive assembly, and industrial applications. High temperature resistance.' } },
  { id: 'transfer-tape', name: 'Transfer Tape', shortDescription: 'An unsupported acrylic adhesive tape for lamination and bonding of thin materials.', description: 'Adhesive Transfer Tapes consist of a thin layer of adhesive on a peel-away release liner. With no carrier, they are extremely conformable and ideal for creating a clean bond line when laminating foams, fabrics, or nameplates.', features: ['Unsupported adhesive (no carrier)', 'Excellent conformability', 'Provides a very thin bond line', 'Good for die-cutting applications'], uses: ['Laminating nameplates and graphic overlays', 'Bonding foams and gaskets', 'Splicing webs of material', 'Mounting lightweight interior trim'], category: 'double-sided-tapes', industries: ['electrical-electronics', 'paper-mills-white-goods'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/transfer%20tape.webp'], seo: { title: 'Adhesive Transfer Tape | Carrier-Free Bonding Solution', description: 'Our adhesive transfer tapes provide a thin, conformable bond line with no carrier. Ideal for laminating nameplates, bonding gaskets, and die-cutting applications.' } },
  { id: 'acrylic-double-sided-tape', name: 'Acrylic Double Sided Tape', shortDescription: 'High-performance acrylic adhesive tape for strong, durable, and weather-resistant bonds.', description: 'This tape features a pure acrylic adhesive that provides excellent durability, temperature resistance, and UV stability. It forms a strong, long-lasting bond to a wide variety of substrates, including metals, glass, and plastics, making it suitable for demanding outdoor applications.', features: ['100% acrylic adhesive for maximum durability', 'Excellent outdoor weather and UV resistance', 'High temperature performance', 'Creates a strong, permanent bond'], uses: ['Automotive trim and emblem attachment', 'Architectural cladding and signage', 'Electronics assembly', 'Heavy-duty mounting applications'], category: 'double-sided-tapes', industries: ['electrical-electronics', 'hvac-insulation', 'paper-mills-white-goods'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/Acrylic%20Double%20Sided%20Tape%20(1).webp'], seo: { title: 'Acrylic Double Sided Tape | Weather-Resistant Bonding', description: 'High-performance acrylic double-sided tape for durable, weather-resistant bonds. Perfect for outdoor mounting, automotive trim, and architectural applications.' } },
  { id: 'double-sided-thermal-tape', name: 'Double Sided Thermal Tape', shortDescription: 'Thermally conductive adhesive tape for bonding heat sinks to electronic components.', description: 'This specialized tape provides both a strong bond and an efficient thermal path for transferring heat away from electronic components. It is a clean and simple alternative to thermal grease and mechanical clips for mounting heat sinks.', features: ['Thermally conductive', 'Electrically insulating', 'Strong adhesive bond', 'Easy to apply'], uses: ['Mounting heat sinks to CPUs, GPUs, and LEDs', 'Bonding components to chassis or heat spreaders', 'Power transistor mounting', 'General thermal management in electronics'], category: 'double-sided-tapes', industries: ['electrical-electronics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/double%20sided%20thermal%20tape.webp'], seo: { title: 'Double Sided Thermal Tape | Thermally Conductive Adhesive', description: 'Our double-sided thermal tape provides a strong bond and excellent heat transfer for mounting heat sinks to CPUs, LEDs, and other electronic components.' } },
  { id: 'double-sided-scrim-tape', name: 'Double-Sided Scrim Tape', shortDescription: 'A fiberglass scrim reinforced tape for high tensile strength and dimensional stability.', description: 'This tape features an aggressive adhesive coated on a fiberglass scrim carrier. The scrim provides excellent strength and prevents stretching, making it ideal for applications that require a stable, high-strength bond.', features: ['Reinforced with fiberglass scrim', 'High tensile strength', 'Dimensionally stable', 'Aggressive adhesive for strong bonds'], uses: ['Carpet and flooring installation', 'Permanent mounting applications', 'Splicing heavy materials', 'Golf grip installation'], category: 'double-sided-tapes', industries: ['paper-mills-white-goods', 'packaging-logistics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/Double-Sided%20Scrim%20Tape.webp'], seo: { title: 'Double Sided Scrim Tape | High-Strength Reinforced Tape', description: 'Our double-sided scrim tape is reinforced with fiberglass for high tensile strength and stability. Ideal for carpet installation and permanent mounting.' } },
  { id: 'eva-foam-tape', name: 'EVA Foam Tape', shortDescription: 'Economical foam tape for general-purpose mounting and gasketing.', description: 'Double-sided EVA (Ethylene Vinyl Acetate) foam tape is a cost-effective solution for less demanding applications. It provides good conformability and cushioning for general-purpose mounting, sealing, and gasketing.', features: ['Economical EVA foam carrier', 'Good for lightweight applications', 'Provides cushioning and vibration damping', 'Available in various thicknesses'], uses: ['Mounting lightweight signs and posters', 'Gaskets for dust and light sealing', 'Crafts and hobbies', 'Cushioning pads'], category: 'double-sided-tapes', industries: ['packaging-logistics', 'automotive-wire-harness'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/eva%20foam%20tape.webp'], seo: { title: 'EVA Foam Tape | Economical Double Sided Mounting Tape', description: 'An economical EVA foam tape for general-purpose, lightweight mounting, gasketing, and cushioning applications. Good conformability and adhesion.' } },
  { id: 'spacer-tapes', name: 'Spacer Tapes', shortDescription: 'Double-sided foam tapes used in structural glazing to maintain a consistent gap for sealant.', description: 'Spacer tapes are open-cell polyurethane or PVC foam tapes used in structural glazing systems. They maintain the specified distance between the glass and the frame, allowing for proper application and curing of structural silicone sealant.', features: ['Maintains consistent spacing in structural glazing', 'Compatible with structural silicones', 'Open-cell foam allows air and moisture to cure sealant', 'Provides initial positioning of glass panels'], uses: ['Structural silicone glazing facades', 'Curtain wall systems', 'Skylights', 'Unitized window systems'], category: 'double-sided-tapes', industries: ['automotive-wire-harness', 'surface-protection'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/spacer%20tape.webp'], seo: { title: 'Structural Glazing Spacer Tape | Foam Spacer Tapes', description: 'Our foam spacer tapes are designed for structural glazing applications to ensure consistent spacing for proper silicone sealant application and curing.' } },
  
  // 4. Specialty Tapes
  { id: 'masking-tape', name: 'Masking Tape', shortDescription: 'General-purpose paper tape for painting, bundling, and light-duty applications.', description: 'A crepe paper tape with a rubber-based adhesive, designed for clean removal from most surfaces. It is ideal for general-purpose masking during painting, as well as for bundling, labeling, and light-duty packaging.', features: ["Crepe paper backing", "Clean removal adhesive", "Conformable to curves and corners", "Easy to tear by hand"], uses: ["Interior paint masking", "Labeling and temporary holding", "Bundling light items", "Craft projects"], category: 'specialty-tapes', industries: ['automotive-wire-harness', 'hvac-insulation'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/masking%20tape.webp'], seo: { title: 'General Purpose Masking Tape | Clean Removal Painter\'s Tape', description: 'Our general-purpose masking tape is ideal for non-critical painting, bundling, and labeling. Features a crepe paper backing for easy tearing and clean removal.' } },
  { id: 'bopp-tape', name: 'BOPP Tape', shortDescription: 'The standard tape for carton sealing and packaging, made from Biaxially Oriented Polypropylene.', description: 'BOPP (Biaxially Oriented Polypropylene) tape is the most common packaging tape used for sealing corrugated boxes. Its high tensile strength and strong adhesive ensure that packages remain secure during shipping and handling.', features: ["BOPP film carrier for strength", "Available with acrylic or hot-melt adhesive", "Resistant to splitting and tearing", "Can be custom printed"], uses: ["Sealing cardboard boxes for shipping", "Medium to heavy-duty packaging", "Bundling items for storage or transit", "General industrial use"], category: 'specialty-tapes', industries: ['packaging-logistics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/bopp%20tape.webp'], seo: { title: 'BOPP Packaging Tape | Carton Sealing & Box Tape', description: 'Our BOPP packaging tape provides a strong, reliable seal for cardboard boxes and cartons. Ideal for shipping, storage, and general industrial use.' } },
  { id: 'aluminium-foil-tape', name: 'Aluminium Foil Tape', shortDescription: 'A heat and light reflective tape used for sealing, patching, and insulation.', description: 'This tape consists of a soft aluminum foil backing with an acrylic adhesive. It conforms well to irregular surfaces and provides excellent performance in a wide range of temperatures. It acts as a vapor barrier and is resistant to flame, moisture, and chemicals.', features: ["Thermally conductive for heating/cooling efficiency", "Resists flame, moisture, weather, and UV", "Heat and light reflective", "Conformable foil backing"], uses: ["Sealing joints and seams in HVAC ductwork", "Patching metal surfaces", "EMI/RFI shielding applications", "Insulation seaming"], category: 'specialty-tapes', industries: ['hvac-insulation', 'electrical-electronics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/aluminum%20foil%20%202%20tape.webp'], seo: { title: 'Aluminium Foil Tape | HVAC, Sealing & Insulation Tape', description: 'Our aluminium foil tape is a heat-reflective, thermally conductive solution for sealing HVAC ducts, insulation seaming, and general patching.' } },
  { id: 'kapton-tape', name: 'Kapton Tape', shortDescription: 'High-temperature resistant polyimide tape for electronics manufacturing.', description: 'Kapton® tape is a polyimide film tape with a silicone adhesive. It is known for its ability to withstand extremely high temperatures, making it indispensable in electronics manufacturing for masking circuit boards during wave soldering and other high-heat processes.', features: ["Extremely high temperature resistance (up to 260°C)", "Polyimide film carrier", "Removes cleanly without residue", "Excellent dielectric strength"], uses: ["Masking PCBs for wave soldering", "High-temperature powder coating masking", "Electrical insulation in motors and transformers", "3D printing bed surface"], category: 'specialty-tapes', industries: ['electrical-electronics', 'paper-mills-white-goods'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/kapton%20tape.webp'], seo: { title: 'Kapton Tape | High Temperature Polyimide Tape for Electronics', description: 'Kapton® polyimide tape offers extreme heat resistance for electronics applications like wave soldering, PCB masking, and high-temperature insulation.' } },
  { id: 'cloth-duct-tape', name: 'Cloth Duct Tape', shortDescription: 'A strong, versatile, and water-resistant tape for general-purpose repairs and bundling.', description: 'Cloth Duct Tape is a durable, all-purpose tape made from a polyethylene-coated cloth scrim with a strong rubber-based adhesive. It tears easily by hand, conforms to irregular surfaces, and provides a strong, water-resistant bond for countless repair, sealing, and bundling jobs.', features: ["PE-coated cloth scrim", "Water-resistant and durable", "Tears easily by hand", "Conforms well to various surfaces"], uses: ["General repairs and patching", "Sealing HVAC ducts (for temporary fixes)", "Bundling heavy items", "Waterproofing and sealing"], category: 'specialty-tapes', industries: ['paper-mills-white-goods', 'hvac-insulation'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/duct%20tape.webp'], seo: { title: 'Cloth Duct Tape | Strong & Water-Resistant All-Purpose Tape', description: 'Our strong and water-resistant cloth duct tape is perfect for a wide range of general repairs, sealing, and bundling applications. Tears easily by hand.' } },
  { id: 'high-temperature-sealing-tape', name: 'High Temperature Sealing Tape', shortDescription: 'Specialized tape designed to withstand extreme heat for sealing and masking.', description: 'These tapes are engineered to perform in high-temperature environments where standard tapes would fail. Depending on the specific type (e.g., Glass Cloth, PTFE, Polyimide), they can be used for sealing, insulating, or masking in processes like powder coating, aerospace assembly, and industrial ovens.', features: ['Excellent thermal endurance', 'Varies by type: PTFE, Glass Cloth, etc.', 'Residue-free removal after heat exposure', 'High tensile strength'], uses: ['Plasma spray masking', 'Heat sealing equipment', 'High-temp powder coating', 'Insulating coils and transformers'], category: 'specialty-tapes', industries: ['hvac-insulation', 'automotive-wire-harness'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/high%20sealing%20tape.webp'], seo: { title: 'High Temperature Sealing & Masking Tape', description: 'Specialized tapes designed to withstand extreme heat for sealing, masking, and insulating in industrial processes like powder coating and plasma spray.' } },
  { id: 'paper-tape', name: 'Paper Tape', shortDescription: 'An eco-friendly, water-activated tape for secure carton sealing.', description: 'Also known as gummed tape, this tape features a kraft paper backing with a water-activated adhesive. When moistened, the adhesive penetrates the carton fibers to create an incredibly strong, tamper-evident bond. It is a recyclable and environmentally friendly packaging solution.', features: ["Water-activated adhesive", "Creates a tamper-evident seal", "Recyclable and eco-friendly", "Can be reinforced with fiberglass for extra strength"], uses: ["High-volume packaging and shipping", "Sealing heavy or valuable cartons", "Picture frame backing", "Eco-conscious packaging"], category: 'specialty-tapes', industries: ['paper-mills-white-goods', 'packaging-logistics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/kraft%20tape.webp'], seo: { title: 'Water-Activated Paper Tape | Eco-Friendly Gummed Tape', description: 'Secure your packages with our eco-friendly, water-activated paper tape. This gummed tape creates a strong, tamper-evident seal and is fully recyclable.' } },
  { id: 'silicone-tape', name: 'Silicone Tape', shortDescription: 'A self-fusing tape that creates a permanent, waterproof seal for repairs.', description: 'Silicone tape is a unique, non-adhesive tape that fuses only to itself when stretched. It creates a permanent, waterproof, and airtight seal that is excellent for emergency repairs on pipes and hoses. It resists high temperatures, fuels, and chemicals.', features: ["Self-fusing (fuses to itself)", "Non-adhesive (no sticky residue)", "Stretches to conform to shapes", "Waterproof and high-temperature resistant"], uses: ["Emergency hose and pipe repairs", "Insulating electrical wiring", "Wrapping tool handles for grip", "Marine and automotive applications"], category: 'specialty-tapes', industries: ['hvac-insulation', 'electrical-electronics', 'paper-mills-white-goods'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/silicone%20tape%202.webp'], seo: { title: 'Self-Fusing Silicone Tape | Waterproof Repair Tape', description: 'Our self-fusing silicone tape creates a permanent, waterproof seal for emergency pipe and hose repairs. Non-adhesive and high-temperature resistant.' } },
  { id: 'polyester-tape', name: 'Polyester Tape', shortDescription: 'A strong, versatile tape with excellent thermal and chemical resistance.', description: 'Polyester tape features a tough polyester film backing with a high-performance adhesive (often silicone or acrylic). It is used in a wide range of applications where strength, thinness, and resistance to high temperatures or chemicals are required.', features: ["High tensile strength", "Excellent temperature and chemical resistance", "Thin profile", "Available in various colors for color-coding"], uses: ["Powder coating masking", "Splicing silicone-coated papers", "Electrical insulation", "Composite bonding"], category: 'specialty-tapes', industries: ['automotive-wire-harness', 'electrical-electronics', 'paper-mills-white-goods'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/polyester%20double%20side.webp'], seo: { title: 'Polyester Tape | High-Temperature & Chemical-Resistant', description: 'Durable polyester tape for high-temperature masking, splicing, and electrical insulation. Offers high strength and excellent chemical resistance.' } },
  { id: 'polyimide-tape', name: 'Polyimide Tape', shortDescription: 'High-performance tape for extreme temperature applications in electronics and aerospace.', description: 'Polyimide tape, commonly known by the brand name Kapton®, is renowned for its exceptional thermal stability over a wide temperature range. It maintains its physical and electrical properties in harsh environments, making it ideal for high-temperature electrical insulation and masking.', features: ['Withstands extreme temperatures (-73°C to 260°C)', 'Excellent electrical insulation properties', 'High tensile strength and dimensional stability', 'Clean removal with no residue'], uses: ['Masking for printed circuit boards during soldering', 'Insulation for motors, transformers, and coils', 'Aerospace applications for wire harnessing', '3D printer bed adhesion'], category: 'antistatic-esd-tapes', industries: ['automotive-wire-harness', 'electrical-electronics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/polyimide%20polyimide%20tape.webp'], seo: { title: 'Polyimide Tape (Kapton) | High-Temperature Insulation', description: 'High-performance polyimide tape (Kapton®) for extreme temperature applications. Ideal for electronics masking, soldering, and high-temp electrical insulation.' } },
  { id: 'pvc-pipe-wrapping-tape', name: 'PVC Pipe Wrapping Tape', shortDescription: 'A corrosion-resistant PVC tape for protecting underground pipes.', description: 'This tough, pliable PVC tape is designed to protect metal pipes from corrosion when buried underground. Its aggressive adhesive and durable backing create a long-lasting barrier against moisture, soil acids, and galvanic currents.', features: ['Excellent corrosion protection', 'Durable and puncture-resistant PVC backing', 'Resistant to moisture, acids, and alkalis', 'Conforms well to pipes and fittings'], uses: ['Protecting underground gas, oil, and water pipelines', 'Insulating against galvanic corrosion', 'Sealing pipe joints and fittings', 'General-purpose pipe wrapping'], category: 'specialty-tapes', industries: ['automotive-wire-harness', 'hvac-insulation'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/pvc%20pipe%20tape%20(1).webp'], seo: { title: 'PVC Pipe Wrapping Tape | Corrosion Protection Tape', description: 'Protect underground pipes from corrosion with our durable PVC pipe wrapping tape. Creates a long-lasting barrier against moisture and soil acids.' } },
  { id: 'bag-sealing-tape', name: 'Bag Sealing Tape', shortDescription: 'A colored PVC tape used with a dispenser to quickly seal produce bags and other packages.', description: 'This brightly colored tape is used in conjunction with a bag sealing dispenser to provide a quick, secure, and tamper-evident seal for poly bags. It is commonly used in grocery stores, bakeries, and industrial packaging operations.', features: ['Used with a bag sealing dispenser', 'Provides a fast and secure seal', 'Bright colors for coding', 'Tamper-evident closure'], uses: ['Sealing produce bags in supermarkets', 'Packaging bakery items', 'Closing small parts bags', 'Industrial packaging lines'], category: 'specialty-tapes', industries: ['packaging-logistics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/bag%20sealing%20tape.webp'], seo: { title: 'Bag Sealing Tape | Produce & Bakery Bag Sealer Tape', description: 'Quickly and securely seal poly bags with our bag sealing tape. Used with a dispenser, it\'s ideal for produce, bakery, and industrial packaging.' } },
  { id: 'acetate-cloth-tape', name: 'Acetate Cloth Tape', shortDescription: 'A conformable, printable tape used for electrical insulation and coil wrapping.', description: 'Acetate cloth tape features a woven acetate fabric backing that is highly conformable and easy to handle. It is often used for electrical insulation applications, such as wrapping coils and transformers, as it can be easily written on for identification.', features: ['Highly conformable acetate cloth backing', 'Printable surface', 'Good electrical insulation properties', 'Resists abrasion and puncture'], uses: ['Wrapping electrical coils, transformers, and motors', 'Wire harness bundling and identification', 'Final outer wrap for components', 'Core insulation'], category: 'specialty-tapes', industries: ['electrical-electronics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/acetate-cloth-tape-white-19mm-x-66m-crop.webp'], seo: { title: 'Acetate Cloth Tape | Electrical Insulation & Coil Wrapping', description: 'Our conformable acetate cloth tape is ideal for electrical insulation, coil wrapping, and wire harness applications. Features a printable surface for identification.' } },
  { id: 'sticky-mat', name: 'Sticky Mat', shortDescription: 'Multi-layered mats that capture dirt and contaminants from shoes before entering clean areas.', description: 'Sticky mats, or tacky mats, feature multiple layers of adhesive-coated film. When placed at the entrance of cleanrooms or sensitive areas, they effectively pull dirt, dust, and contaminants off the soles of shoes, helping to maintain a clean environment. Once a layer is saturated, it can be peeled away to reveal a fresh one.', features: ['Captures dirt and dust from footwear', 'Peel-off disposable layers', 'Non-skid backing holds mat in place', 'Maintains cleanliness in controlled environments'], uses: ['Entrances to cleanrooms and laboratories', 'Hospitals and healthcare facilities', 'Construction sites to reduce tracking dust', 'Data centers'], category: 'specialty-tapes', industries: ['paper-mills-white-goods', 'automotive-wire-harness'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/stickymat.webp'], seo: { title: 'Sticky Mat | Tacky Mat for Cleanroom Entrances', description: 'Maintain cleanliness with our multi-layered sticky mats. They capture dirt and contaminants from shoes at the entrance to cleanrooms, labs, and sensitive areas.' } },
  { id: 'fine-line-masking-tape', name: 'Fine Line Masking Tape', shortDescription: 'A thin tape designed to create sharp, clean paint lines for detailed work.', description: 'Fine line tapes are engineered with a thin, strong backing (often vinyl or polyester) that prevents paint bleed and creates exceptionally sharp, clean edges. They are more flexible than standard masking tape, allowing them to conform to tight curves, making them essential for automotive custom painting and detailed industrial work.', features: ['Creates sharp, clean paint lines', 'Flexible backing for curves', 'Resists paint bleed-through', 'Clean removal without residue'], uses: ['Automotive custom painting and graphics', 'Industrial painting with sharp lines', 'Architectural detailing', 'Model and hobby painting'], category: 'specialty-tapes', industries: ['automotive-wire-harness'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/fine%20line%20masking%20tape.webp'], seo: { title: 'Fine Line Masking Tape | Sharp Paint Line Tape', description: 'Achieve perfectly sharp, clean paint lines with our fine line masking tape. Its flexible backing conforms to curves, making it ideal for automotive painting.' } },
  { id: 'emi-shielding-tape', name: 'EMI Shielding Tape', shortDescription: 'Conductive foil tapes used to block electromagnetic interference in electronics.', description: 'EMI shielding tapes are made from a conductive metal foil (typically copper or aluminum) with a conductive adhesive. They are used to shield components, seal enclosures, and ground electronics to protect them from electromagnetic interference (EMI) and radio frequency interference (RFI).', features: ['Conductive foil backing (Copper or Aluminum)', 'Conductive adhesive for full shielding', 'Blocks EMI and RFI', 'Solderable for grounding'], uses: ['Shielding cables and connectors', 'Sealing EMI shielded rooms and enclosures', 'Grounding electronic components', 'Prototype and PCB repair'], category: 'antistatic-esd-tapes', industries: ['automotive-wire-harness', 'electrical-electronics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/emi%20sheliding%20tape.webp'], seo: { title: 'EMI Shielding Tape | Conductive Copper & Aluminum Foil Tape', description: 'Block electromagnetic interference with our EMI shielding tapes. Conductive copper and aluminum foil tapes for shielding cables, enclosures, and grounding electronics.' } },
  { id: 'mica-tape', name: 'Mica Tape', shortDescription: 'High-temperature, high-voltage insulation tape for fire-resistant cables and coils.', description: 'Mica tape is made from mica paper integrated with a glass cloth or film carrier. It offers exceptional thermal and dielectric properties, maintaining its integrity even when exposed to direct flame. This makes it a critical component for creating fire-resistant cables and insulating high-voltage coils.', features: ['Extreme temperature and fire resistance', 'Excellent high-voltage insulation', 'Flexible and conformable', 'Maintains integrity under fire'], uses: ['Insulation for fire-resistant cables', 'Winding high-voltage motor and generator coils', 'Furnace and induction coil insulation', 'Nuclear power applications'], category: 'specialty-tapes', industries: ['electrical-electronics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/mica%20tape.webp'], seo: { title: 'Mica Tape | High-Voltage & Fire-Resistant Insulation Tape', description: 'Our mica tape provides extreme temperature and fire resistance, making it the ideal insulation for fire-resistant cables and high-voltage motor coils.' } },
  { id: 'copper-foil-tape', name: 'Copper Foil Tape', shortDescription: 'A versatile conductive tape for EMI shielding, grounding, and electronics repair.', description: 'Copper foil tape with a conductive adhesive is a multi-purpose solution in electronics. It\'s used for EMI/RFI shielding, creating circuit traces on a PCB, grounding, and even as a snail and slug barrier in gardening. Its high conductivity and solderability make it extremely versatile.', features: ['Conductive copper foil and adhesive', 'Excellent for EMI/RFI shielding', 'Solderable for repairs and prototyping', 'Flexible and conformable'], uses: ['Shielding guitar cavities', 'PCB repair and prototyping', 'Stained glass crafting', 'Grounding applications'], category: 'antistatic-esd-tapes', industries: ['electrical-electronics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/copper%20tape%202.webp'], seo: { title: 'Copper Foil Tape with Conductive Adhesive | EMI Shielding', description: 'Versatile copper foil tape with conductive adhesive. Ideal for EMI shielding, PCB repair, stained glass crafting, and grounding applications.' } },
  { id: 'nano-magic-tape', name: 'Nano Magic Tape', shortDescription: 'A reusable, double-sided gel tape that sticks to almost any surface.', description: 'This innovative tape uses nanotechnology to create a strong but removable and reusable bond. It\'s a transparent gel tape that can be washed and reused multiple times. It\'s perfect for temporary mounting of pictures, decorations, and household items without leaving holes or residue.', features: ['Reusable and washable', 'Double-sided with strong adhesion', 'Removes cleanly without residue', 'Transparent and discreet'], uses: ['Hanging pictures and posters', 'Securing rugs and mats', 'Organizing cables and items on walls', 'Temporary mounting for decorations'], category: 'double-sided-tapes', industries: ['packaging-logistics', 'paper-mills-white-goods'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/silicone%20tape.webp'], seo: { title: 'Reusable Nano Magic Tape | Washable Double-Sided Gel Tape', description: 'Our reusable Nano Magic Tape is a washable, double-sided gel tape for damage-free mounting. Stick and re-stick pictures, posters, and more.' } },
  { id: 'thermal-conductive-pads', name: 'Thermal Conductive Pads', shortDescription: 'Soft, conformable pads for transferring heat between electronic components and heat sinks.', description: 'Thermal pads are a type of gap-filling material that is soft, compliant, and thermally conductive. They are used to fill air gaps between a heat source (like a CPU) and a heat sink, providing a much more efficient path for heat to escape than air. They are a clean and easy alternative to thermal paste.', features: ['High thermal conductivity', 'Soft and conformable to fill gaps', 'Electrically insulating', 'Easy to cut and apply'], uses: ['Bridging gaps between CPUs/GPUs and heat sinks', 'Cooling memory modules and chipsets', 'LED lighting thermal management', 'Automotive electronics'], category: 'specialty-tapes', industries: ['electrical-electronics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/thermal%20condu%20pads.webp'], seo: { title: 'Thermal Conductive Pads | Gap Filling Thermal Interface', description: 'Our soft, thermally conductive pads are ideal for filling gaps between electronic components and heat sinks to improve heat dissipation. Easy alternative to paste.' } },
  { id: 'pe-surface-protection-film', name: 'PE Surface Protection Film', shortDescription: 'A self-adhesive film that protects surfaces from scratches, dirt, and damage.', description: 'Polyethylene (PE) Surface Protection Film is a temporary, self-adhesive film used to protect surfaces like metal, glass, plastic, and laminates during manufacturing, transit, and installation. It guards against scratches, tool marks, and dirt, then removes cleanly without leaving residue.', features: ['Protects surfaces from scratches and dirt', 'Clean removal adhesive leaves no residue', 'Available in various tack levels', 'Puncture and abrasion resistant'], uses: ['Protecting polished metal and aluminum extrusions', 'Guarding glass and windows during construction', 'Covering laminates and countertops', 'Automotive paint protection'], category: 'specialty-tapes', industries: ['surface-protection', 'hvac-insulation'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/surface%20protection%20tape.webp'], seo: { title: 'PE Surface Protection Film | Temporary Protective Film', description: 'Protect your valuable surfaces with our PE Surface Protection Film. This self-adhesive film guards against scratches and dirt, then removes cleanly without residue.' } },
  { id: 'powder-coated-tape', name: 'Powder Coated Tape', shortDescription: 'High-temperature masking tape specifically designed for powder coating processes.', description: 'This is a category of high-temperature tapes (often polyester or polyimide) designed to withstand the heat of powder coating ovens. They create clean mask lines and remove without leaving adhesive residue on the part, ensuring a professional finish.', features: ['Withstands high temperatures of powder coating ovens', 'Removes cleanly without residue', 'Flexible for masking curved surfaces', 'Chemical resistant'], uses: ['Masking parts during powder coating', 'Masking for e-coating and anodizing', 'High-temperature splicing', 'General high-temp masking'], category: 'specialty-tapes', industries: ['surface-protection'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/green-powder-coating-tape-500x500%20(1).webp'], seo: { title: 'Powder Coating Masking Tape | High Temperature Tape', description: 'Our high-temperature masking tapes are designed for powder coating, withstanding oven temperatures and removing cleanly for a perfect finish.' } },
  { id: 'glass-protection-tape', name: 'Glass Protection Tape', shortDescription: 'A blue, low-tack film that protects windows and glass during construction and painting.', description: 'This blue, UV-resistant film adheres to glass surfaces to protect them from paint overspray, mortar stains, and scratches during construction or renovation. It offers reliable protection for up to 60 days and removes cleanly.', features: ['Low-tack adhesive for easy, clean removal', 'UV resistant for outdoor applications', 'Protects glass from paint and scratches', 'Slightly transparent to let light through'], uses: ['Protecting windows during construction and painting', 'Guarding glass doors and mirrors', 'Automotive glass protection during transit', 'Marine applications'], category: 'specialty-tapes', industries: ['surface-protection'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/glass-protection-tape.webp'], seo: { title: 'Glass Protection Tape | Blue Protective Film for Windows', description: 'Protect windows and glass from scratches and paint during construction with our blue, UV-resistant glass protection tape. Removes cleanly.' } },
  { id: 'lamination-tape', name: 'Lamination Tape', shortDescription: 'A protective film designed to safeguard hard floors like wood and laminate.', description: 'This film provides temporary protection for hard surfaces like hardwood floors, laminates, and tiles. It guards against scratches, paint spills, and dirt during construction, moving, or events, and removes cleanly without damaging the floor\'s finish.', features: ['Protects hard floors from damage', 'Safe for factory-finished hardwood, laminate, and tile', 'Clean removal without residue', 'Durable enough for foot traffic'], uses: ['Protecting floors during construction and renovation', 'Open houses and events', 'Moving day protection', 'Guarding against pet scratches'], category: 'specialty-tapes', industries: ['surface-protection'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/lamination%20tape.webp'], seo: { title: 'Lamination Tape | Hard Floor & Wood Protection Film', description: 'Protect your hardwood, laminate, and tile floors from scratches and spills with our temporary protection film. Durable and removes cleanly.' } },
  { id: 'aluminium-foil-scrim-kraft-tape-fsk', name: 'Aluminium Foil Scrim Kraft Tape (FSK)', shortDescription: 'A 3-way foil-scrim-kraft tape for sealing foil-faced insulation.', description: 'FSK Tape is a specialized tape with a backing made of aluminum foil, a fiberglass scrim for strength, and a kraft paper layer. It is used for seaming and sealing foil-faced insulation materials in HVAC and construction to create a strong, vapor-proof seal.', features: ['Foil-Scrim-Kraft (FSK) backing', 'Creates a strong vapor barrier', 'High tensile strength due to fiberglass scrim', 'Specifically designed for foil-faced insulation'], uses: ['Sealing seams of foil-faced fiberglass duct wrap', 'Joining foil-faced insulation boards', 'HVAC system repairs', 'General vapor barrier applications'], category: 'specialty-tapes', industries: ['hvac-insulation'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/foil-scrim-kraft-tape.webp'], seo: { title: 'FSK Tape | Foil-Scrim-Kraft Tape for Insulation Sealing', description: 'Our FSK tape features a foil-scrim-kraft backing, ideal for seaming and sealing foil-faced insulation in HVAC and construction to create a durable vapor barrier.' } },
  { id: 'aluminium-pet-tape-alupet', name: 'Aluminium PET Tape (ALUPET)', shortDescription: 'Aluminium foil laminated with polyester for high strength and puncture resistance.', description: 'This tape combines the heat-reflective properties of aluminum foil with the strength and puncture resistance of a polyester (PET) film. It is a durable choice for demanding sealing and shielding applications.', features: ['Aluminum foil laminated with PET film', 'High tensile strength and puncture resistance', 'Heat and light reflective', 'Excellent vapor barrier'], uses: ['Demanding HVAC duct sealing', 'Reflective insulation seaming', 'EMI/RFI shielding', 'Automotive applications'], category: 'specialty-tapes', industries: ['hvac-insulation'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/aluminium%20pet.webp'], seo: { title: 'ALUPET Tape | Aluminum PET Foil Tape', description: 'ALUPET tape combines aluminum foil with a strong polyester film for high strength and puncture resistance. Ideal for demanding HVAC and insulation applications.' } },
  { id: 'aluminium-butyl-tape', name: 'Aluminium Butyl Tape', shortDescription: 'A foil tape with an extremely sticky butyl rubber adhesive for sealing leaks.', description: 'This tape features an aluminum foil backing with a thick, highly conformable butyl rubber adhesive. It creates an instant, waterproof seal on almost any surface and is excellent for repairing leaks in roofs, gutters, and RVs. It remains flexible in low temperatures.', features: ["Super sticky butyl rubber adhesive", "Instantly creates a waterproof seal", "Conformable to irregular surfaces", "UV and temperature resistant"], uses: ["Roof and gutter leak repairs", "Sealing around windows and skylights", "RV and mobile home repairs", "HVAC duct sealing"], category: 'specialty-tapes', industries: ['hvac-insulation'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/butyl.webp'], seo: { title: 'Aluminium Butyl Tape | Waterproof Leak Repair Tape', description: 'Instantly fix leaks with our aluminum butyl tape. The super sticky butyl adhesive creates a waterproof seal on roofs, gutters, and more.' } },
  { id: 'fiber-glass-cloth-tape', name: 'Fiber Glass Cloth Tape', shortDescription: 'A high-strength, high-temperature tape for demanding insulation and repair.', description: 'Fiberglass cloth tape has extremely high tensile strength and is resistant to high temperatures, making it suitable for heavy-duty applications. It will not shrink, stretch, or burn and is used for permanent sealing, high-temperature duct wrapping, and electrical insulation.', features: ['Extremely high tensile strength', 'High temperature resistance', 'Abrasion and puncture resistant', 'Will not burn'], uses: ['Permanent sealing of high-temperature ducts', 'Hot spot repairs in industrial ovens', 'Wrapping electrical coils and cables', 'Reinforcing and repairing'], category: 'specialty-tapes', industries: ['hvac-insulation', 'electrical-electronics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/fiberglass%20tape.webp'], seo: { title: 'Fiberglass Cloth Tape | High-Strength & High-Temperature', description: 'Our fiberglass cloth tape offers extreme strength and high temperature resistance for permanent sealing, high-temp ducting, and electrical insulation.' } },
  { id: 'nbr-foam-tapes', name: 'NBR Foam Tapes', shortDescription: 'Nitrile foam tapes for excellent gasketing, sealing, and insulation.', description: 'NBR (Nitrile Butadiene Rubber) foam tapes offer excellent resistance to oils, fuels, and chemicals. They are a durable choice for gasketing and sealing applications in automotive and industrial environments where exposure to such substances is common.', features: ['Excellent oil and fuel resistance', 'Closed-cell foam for effective sealing', 'Good cushioning and conformability', 'Resistant to a range of temperatures'], uses: ['Gaskets in automotive and industrial machinery', 'Sealing panels and enclosures', 'Weatherstripping', 'Vibration damping'], category: 'specialty-tapes', industries: ['hvac-insulation'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/nrm%20foam%20tape.webp'], seo: { title: 'NBR Foam Tape | Oil Resistant Nitrile Foam Gasketing Tape', description: 'Our NBR foam tapes offer excellent oil and chemical resistance, making them ideal for gasketing and sealing in demanding automotive and industrial applications.' } },
  { 
    id: 'air-vent-tape', 
    name: 'Air Vent Tape', 
    shortDescription: 'Specialized tape used to seal air vents during vehicle painting processes.', 
    description: 'This uniquely designed tape features a strong adhesive on the edges with a non-adhesive center section. It is used to cover air vents on vehicles before painting, preventing overspray from entering while allowing air to escape, avoiding bubbling or blistering of the tape.',
    features: ['Adhesive-free center with adhesive edges', 'Prevents paint overspray in vents', 'Allows air to escape', 'Clean, one-piece removal'],
    uses: ['Masking vehicle air vents for painting', 'Automotive body shop applications', 'Sealing openings where venting is needed'],
    category: 'specialty-tapes', 
    industries: ['hvac-insulation', 'automotive-wire-harness'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/air%20vent%20tape.webp'],
    seo: { title: 'Air Vent Tape for Automotive Painting & Masking', description: 'Specialized air vent tape with an adhesive-free center to seal vents during automotive painting, preventing overspray while allowing air to escape.' }
  },

  // 5. Teflon & PTFE Tapes
  { 
    id: 'ptfe-coated-fiberglass-fabric-non-adhesive', 
    name: 'PTFE Coated Fiberglass Fabric (Non-Adhesive)', 
    shortDescription: 'A heat-resistant, non-stick fabric used as a reusable release sheet.', 
    description: 'This is a fiberglass cloth that has been coated with PTFE, providing a smooth, non-stick surface. It is not an adhesive tape but a fabric used as a durable, reusable release sheet in heat sealing, baking, and composite molding applications.',
    features: ['Non-stick PTFE surface', 'High temperature resistance', 'Durable and reusable', 'Excellent chemical resistance'],
    uses: ['Heat press release sheets', 'Baking and oven liners', 'Composite molding release fabric', 'Gaskets and seals'],
    category: 'teflon-ptfe-tapes', 
    industries: ['electrical-electronics', 'packaging-logistics', 'paper-mills-white-goods'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/ptef%20non%20adhesive.webp'],
    seo: { title: 'PTFE Coated Fiberglass Fabric | Non-Adhesive Release Sheet', description: 'A durable, reusable, non-stick PTFE coated fiberglass fabric. Ideal as a release sheet for heat pressing, baking, and composite molding.' }
  },
  { 
    id: 'ptfe-silicone-adhesive-tape', 
    name: 'PTFE Silicone Adhesive Tape', 
    shortDescription: 'A PTFE-coated fiberglass tape with a high-temperature silicone adhesive.', 
    description: 'This tape combines a slick, non-stick PTFE surface with a high-temperature silicone adhesive. It is used to create a friction-free, heat-resistant surface on machinery, heat sealers, and chutes where a sticky backing is required.',
    features: ['Non-stick PTFE surface', 'High-temperature silicone adhesive', 'Durable fiberglass carrier', 'Excellent release properties'],
    uses: ['Lining heat sealing bars', 'Covering rollers and chutes', 'Mold release applications', 'High-temperature wire harnessing'],
    category: 'teflon-ptfe-tapes', 
    industries: ['paper-mills-white-goods', 'hvac-insulation'], 
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/silicone%20adhesive.webp'],
    seo: { title: 'PTFE Silicone Adhesive Tape | High-Temp Non-Stick Tape', description: 'Our PTFE tape with silicone adhesive provides a heat-resistant, non-stick surface for heat sealers, rollers, and industrial machinery.' }
  },
  {
    id: 'ptfe-coated-fiberglass-fabric-silicone-adhesive',
    name: 'PTFE Coated Fiberglass Fabric with Silicone Adhesive',
    shortDescription: 'Industrial-grade PTFE tape with silicone adhesive for high-temp, non-stick applications.',
    description: 'PTFE (Teflon) Coated Fiberglass Fabric with Silicone Adhesive is designed for industrial applications requiring high temperature resistance and a non-stick surface. The fiberglass base gives excellent strength and dimensional stability, while the PTFE coating ensures chemical resistance and slickness. Its silicone adhesive sticks well to metals, glass, and plastics and offers easy peel without residue.',
    features: ['PTFE coating provides low friction and chemical resistance', 'Strong fiberglass core maintains shape under pressure', 'Silicone adhesive rated for high temperatures', 'No liner – quick and easy to apply', 'Excellent release surface and electrical insulation properties'],
    uses: ['Wrapping heat sealing bars and rollers', 'Surface protection in high-friction zones', 'Electrical insulation', 'Non-stick layering in industrial machinery'],
    category: 'teflon-ptfe-tapes',
    industries: ['automotive-wire-harness', 'electrical-electronics', 'packaging-logistics'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/ptef%20fiberglass%20with%20silicone%20adhesive.webp'],
    color: 'Brown / Grey',
    brand: 'Tape India',
    seo: { title: 'PTFE Coated Fiberglass Tape with Silicone Adhesive', description: 'High-temp, non-stick PTFE tape with a fiberglass core and silicone adhesive. Ideal for heat sealing bars, rollers, and industrial machinery protection.' }
  },
  {
    id: 'ptfe-coated-fiberglass-fabric-silicone-adhesive-liner',
    name: 'PTFE Coated Fiberglass Fabric with Silicone Adhesive & Liner',
    shortDescription: 'Premium PTFE tape with a release liner for precision die-cutting and placement.',
    description: 'This advanced-grade PTFE Coated Fiberglass Fabric comes with a high-performance silicone adhesive and a removable release liner. The liner helps in precise placement, die-cutting, and storage. The PTFE coating provides a smooth, chemical-resistant, non-stick surface, while the fiberglass core enhances strength and dimensional control.',
    features: ['PTFE surface offers non-stick and low-friction performance', 'Heat-resistant silicone adhesive bonds to metal and plastic', 'Release liner allows clean, accurate placement', 'High durability under temperature and mechanical stress', 'Ideal for converting and custom die-cutting applications'],
    uses: ['Lining of heat seal bars and plates', 'Conveyor belt surface covering', 'Die-cutting insulation pads', 'Food and packaging equipment lining'],
    category: 'teflon-ptfe-tapes',
    industries: ['electrical-electronics', 'packaging-logistics', 'paper-mills-white-goods'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/PTFE%20Coated%20Fiberglass%20Fabric%20with%20Silicone%20Adhesive%20%26%20Liner.webp'],
    color: 'Brown / Beige',
    brand: 'Tape India',
    seo: { title: 'PTFE Tape with Liner & Silicone Adhesive', description: 'Premium PTFE coated fiberglass tape with a release liner for easy die-cutting and precise placement in high-temperature industrial applications.' }
  },

  // 6. Antistatic & ESD Tapes
  { id: 'conductive-grid-tape', name: 'Conductive Grid Tape', shortDescription: 'An anti-static tape with a conductive grid pattern for use in ESD-sensitive areas.', description: 'This three-layer tape features a conductive grid buried between two static-dissipative polymer layers. This design ensures it does not generate a static charge when unrolled or removed, making it safe for sealing and packaging in Electrostatic Protected Areas (EPAs).', features: ["Buried conductive grid pattern", "Does not generate a triboelectric charge", "Ideal for use in in EPAs", "Transparent for easy viewing of contents"], uses: ["Sealing ESD bags and containers", "Office use within an EPA", "Securing documents in ESD-sensitive areas", "General purpose use where static is a concern"], category: 'antistatic-esd-tapes', industries: ['electrical-electronics', 'automotive-wire-harness'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/conductive%20grind%20tape.webp'], seo: { title: 'Conductive Grid Tape | Anti-Static ESD Safe Tape', description: 'Our conductive grid tape is designed for use in ESD-sensitive areas. Its anti-static properties make it safe for sealing ESD bags and general use in an EPA.' } },
  { id: 'esd-kapton-tape', name: 'ESD Kapton Tape', shortDescription: 'High-temperature polyimide tape with anti-static properties for electronics.', description: 'This specialized tape combines the extreme heat resistance of Kapton® with anti-static properties. It is designed for masking PCBs and other electronic components during soldering, where both high temperatures and ESD protection are critical.', features: ["High-temperature resistance of Kapton®", "Anti-static properties to prevent ESD damage", "Clean removal without residue", "Ideal for electronics manufacturing"], uses: ["Masking PCBs with ESD-sensitive components", "High-temperature masking in static-controlled environments", "Wave soldering applications", "Electronics repair"], category: 'antistatic-esd-tapes', industries: ['electrical-electronics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/esd%20kapton.webp'], seo: { title: 'ESD Kapton Tape | High-Temperature Anti-Static Tape', description: 'ESD-safe Kapton® tape combines high-temperature resistance with anti-static properties, making it ideal for masking PCBs during soldering.' } },
  { id: 'anti-static-polyester-tape', name: 'Anti-Static Polyester Tape', shortDescription: 'A polyester tape treated to be anti-static for general use in EPAs.', description: 'This tape is a general-purpose polyester tape that has been treated with an anti-static coating. It provides the strength and durability of polyester while being safe to use in environments where static discharge could damage sensitive components.', features: ["Durable polyester film backing", "Treated with an anti-static coating", "Low static generation", "General purpose use in EPAs"], uses: ["Splicing in electronics manufacturing", "General packaging and sealing within an EPA", "Color-coding static-sensitive materials", "Cleanroom applications"], category: 'antistatic-esd-tapes', industries: ['electrical-electronics', 'paper-mills-white-goods'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/anti%20static%20polyester%20tape.webp'], seo: { title: 'Anti-Static Polyester Tape | ESD Safe Splicing Tape', description: 'Our anti-static polyester tape is a durable solution for splicing and general-purpose use in ESD-sensitive environments and cleanrooms.' } },
  { id: 'esd-floor-marking-tape', name: 'ESD Floor Marking Tape', shortDescription: 'Floor marking tape with a permanent static dissipative logo for marking EPAs.', description: 'This floor marking tape is used to clearly define the boundaries of an Electrostatic Protected Area (EPA). It features the standard ESD warning symbol and text, ensuring personnel are aware they are entering a static-controlled zone.', features: ["Clearly marks the boundary of an EPA", "Features ESD warning symbol", "Durable for foot traffic", "Helps enforce safety protocols"], uses: ["Defining the perimeter of an EPA", "Marking walkways within static-controlled areas", "Aisle marking in electronics manufacturing", "Safety marking for ESD workstations"], category: 'safety-tapes', industries: ['automotive-wire-harness'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/esd%20floor%20marking.webp'], seo: { title: 'ESD Floor Marking Tape | EPA Boundary & Aisle Marking', description: 'Clearly define your Electrostatic Protected Areas (EPAs) with our durable ESD floor marking tape, featuring the standard ESD warning symbol.' } },
  
  // New Products
  {
    id: 'green-polyester-tape',
    name: 'Green Polyester Tape',
    shortDescription: 'High-temperature masking tape for powder coating, anodizing, and electroplating.',
    description: 'Green Polyester Tape is designed for high-temperature masking applications such as powder coating, anodizing, electroplating, and general painting. It features a high-performance silicone adhesive that ensures excellent bonding to metal and plastic surfaces while allowing residue-free removal even after exposure to 230°C for up to 30 minutes. Ideal for precise masking and clean paint lines, this tape performs flawlessly in demanding environments.',
    features: ['Withstands high temperatures up to 230°C (30 minutes)', 'No adhesive residue after removal', 'Excellent chemical and solvent resistance', 'High tensile strength and strong shear adhesion', 'ROHS compliant', 'Can be supplied in custom widths'],
    uses: ['Masking during powder coating and anodizing', 'Electroplating and painting jobs', 'Splicing and joining silicone release liners', 'Tape making and label printing process'],
    category: 'specialty-tapes',
    industries: ['automotive-wire-harness', 'electrical-electronics', 'packaging-logistics', 'surface-protection'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/green%20polyster'],
    color: 'Green',
    seo: { title: 'Green Polyester Tape | High Temp Masking Tape', description: 'High-performance green polyester tape with silicone adhesive for high-temperature masking in powder coating, anodizing, and electroplating. Residue-free removal.' }
  },
  {
    id: 'green-polyester-tape-with-liner',
    name: 'Green Polyester Tape with Liner',
    shortDescription: 'High-temp green polyester tape with a liner, ideal for die-cutting and precision masking.',
    description: 'Green Polyester Tape with Liner is ideal for demanding masking operations requiring precise application and clean removal. Coated with high-performance silicone adhesive and equipped with a release liner, it is perfect for die-cutting and high-temp masking. This tape performs well in powder coating, anodizing, and chemical processing environments, withstanding temperatures up to 204°C (400°F). It peels off cleanly in one piece without slivering or adhesive residue.',
    features: ['Release liner for easy die-cutting and storage', 'Clean, one-piece removal after exposure to heat', 'Excellent for sharp paint lines in powder coating', 'Highly resistant to chemicals and solvents', 'Performs under a wide temperature range (-50°C to 204°C)', 'Strong adhesion and high durability'],
    uses: ['Precision masking for powder coating, plating, anodizing', 'Die-cutting applications', 'High-temp masking in electronics manufacturing', 'Clean-room and chemical process environments'],
    category: 'specialty-tapes',
    industries: ['automotive-wire-harness', 'electrical-electronics', 'packaging-logistics', 'surface-protection'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/green%20polyster%20with%20liner.webp'],
    color: 'Green',
    seo: { title: 'Green Polyester Tape with Liner | High Temp Die-Cut Masking', description: 'Our green polyester tape with a release liner is perfect for precision die-cutting and high-temperature masking in powder coating and electronics. Clean removal.' }
  },
  { id: 'polyimide-double-sided-tape', name: 'Polyimide Double-Sided Tape', shortDescription: 'High-temperature double-sided tape with a polyimide carrier.', description: 'This tape combines the extreme temperature resistance of polyimide with a double-sided adhesive configuration. It is used for high-temperature mounting and bonding applications in electronics where other tapes would fail.', features: ['Extreme temperature resistance', 'Double-sided adhesive', 'Thin but strong polyimide carrier', 'Clean removal'], uses: ['Mounting components in high-temperature environments', 'Splicing materials before oven processes', 'Flexible circuit board bonding', 'Aerospace applications'], category: 'antistatic-esd-tapes', industries: ['electrical-electronics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/double-sided-polyimide-tapes-1.webp'], seo: { title: 'Polyimide Double-Sided Tape | High-Temperature Bonding', description: 'A high-temperature, double-sided polyimide tape for mounting and bonding in extreme heat environments, such as electronics and aerospace assembly.' } },
  { id: 'polyimide-film-tape', name: 'Polyimide Film Tape', shortDescription: 'High-temperature resistant tape for electronics manufacturing and insulation.', description: 'Polyimide film tape, often referred to by the brand name Kapton®, is a high-performance tape with exceptional thermal stability. It maintains its physical and electrical properties across a wide temperature range, making it ideal for masking during wave soldering, insulating coils, and other demanding electronic and aerospace applications.', features: ["Withstands extreme temperatures (up to 260°C)", "Excellent dielectric strength", "High tensile strength and dimensional stability", "Clean removal without adhesive residue"], uses: ["Masking printed circuit boards for wave soldering", "Electrical insulation in motors, transformers, and coils", "Aerospace wire harnessing", "3D printer bed surface"], category: 'antistatic-esd-tapes', industries: ['electrical-electronics'], images: ['https://file.garden/aIULwzQ_QkPKQcGw/polyimide%20flim%20tape.webp'], seo: { title: 'Polyimide Film Tape (Kapton®) | High-Temp Electrical Tape', description: 'Our polyimide film tape offers outstanding thermal resistance and electrical insulation for demanding applications like PCB masking, coil wrapping, and more.' } },
  {
    id: 'tin-plated-copper-tape',
    name: 'Tin Plated Copper Tape',
    shortDescription: 'A high-performance tape featuring a tin-plated copper foil for superior EMI/RFI shielding, grounding, and solderability. Its conductive adhesive ensures a reliable electrical connection.',
    description: "Our Tin Plated Copper Tape is an essential component for advanced electronics and electrical applications. The tin plating over the copper foil provides excellent resistance to oxidation and corrosion, ensuring long-term performance and reliable solder connections. This tape is engineered with a high-performance conductive adhesive, creating a secure electrical bond for effective EMI/RFI shielding, static charge draining, and grounding applications. \n\n The tape's robust construction makes it ideal for shielding cables, connectors, and enclosures from unwanted electromagnetic interference. Its solderability allows for easy integration into circuit boards and electronic assemblies, making it a versatile choice for prototyping, repair, and manufacturing. The flexible foil conforms easily to irregular shapes, providing complete coverage and protection in even the most compact electronic devices.",
    features: ["Tin-plated copper foil for superior corrosion resistance", "Highly conductive acrylic adhesive", "Excellent EMI/RFI shielding effectiveness", "Easily solderable for secure grounding connections", "Supplied on a removable liner for easy handling", "Flexible and conformable to irregular surfaces"],
    uses: ["EMI/RFI shielding for electronic enclosures and cables", "Grounding static charges in sensitive environments", "Creating electrical connections on PCBs", "Repairing and modifying circuit traces", "Shielding individual components within a device"],
    category: 'antistatic-esd-tapes',
    industries: ['electrical-electronics'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/tin%20copper%20tape.webp'],
    seo: { title: 'Tin Plated Copper Tape for EMI Shielding & Grounding', description: 'High-conductivity tin-plated copper tape for EMI/RFI shielding and grounding in electronics. Offers superior corrosion resistance and is easily solderable.' }
  },
  {
    id: 'pink-rayon-tape',
    name: 'Pink Rayon Tape',
    shortDescription: 'A specialized, high-temperature rayon tape designed for automotive wire harness applications. Provides excellent abrasion resistance and flexibility for bundling and protecting cables.',
    description: "Pink Rayon Tape is a high-performance adhesive tape specifically engineered for the demanding requirements of the automotive industry. Its rayon cloth backing offers exceptional flexibility and conformability, making it perfect for tightly wrapping wire harnesses and cables, even around sharp bends and in tight spaces. The vibrant pink color provides easy identification during assembly and maintenance. \n\n This tape features a strong, rubber-based adhesive that provides a secure bond over a wide temperature range, ensuring long-term reliability. Its surface is designed for excellent abrasion resistance, protecting critical wiring from friction, vibration, and general wear and tear. It tears easily by hand, allowing for quick and efficient application on the assembly line.",
    features: ["Flexible and conformable rayon cloth backing", "High abrasion resistance protects wiring", "Strong adhesive for a secure, long-lasting bond", "Distinctive pink color for easy identification", "Tears easily by hand for efficient application", "Withstands automotive temperature fluctuations"],
    uses: ["Wrapping and bundling automotive wire harnesses", "Protecting cables and wires from abrasion", "Noise and vibration damping in vehicle interiors", "Securing components in engine compartments", "Color-coding for assembly lines"],
    category: 'specialty-tapes',
    industries: ['automotive-wire-harness'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/pink%20rayon.webp'],
    seo: { title: 'Pink Rayon Tape for Automotive Wire Harness Wrapping', description: 'High-performance pink rayon tape for bundling and protecting automotive wire harnesses. Flexible, abrasion-resistant, and ideal for high-temp environments.' }
  },
  {
    id: 'yellow-polyester-tape',
    name: 'Yellow Polyester Tape',
    shortDescription: 'A high-visibility yellow polyester tape with a silicone adhesive for high-temperature masking and splicing. Offers clean removal and excellent chemical resistance.',
    description: "Our Yellow Polyester Tape is a versatile solution for industrial applications requiring high visibility and high-temperature performance. The vibrant yellow color makes it ideal for color-coding, marking, and identifying splices. Its tough polyester film backing provides excellent tensile strength and resistance to tearing and punctures. \n\n Equipped with a high-performance silicone adhesive, this tape adheres securely to a variety of surfaces and can withstand temperatures up to 200°C. It removes cleanly without leaving adhesive residue, making it perfect for masking applications in powder coating, e-coating, and anodizing. The tape's chemical resistance also makes it suitable for splicing silicone-coated liners and films.",
    features: ["High-visibility yellow color for easy identification", "Durable polyester film backing", "High-temperature silicone adhesive (up to 200°C)", "Clean, residue-free removal", "Excellent chemical and solvent resistance", "High tensile strength"],
    uses: ["High-temperature masking for powder coating and anodizing", "Splicing silicone-coated films and papers", "Color-coding parts and materials", "Layer insulation in transformers and coils", "Identifying defects in web processing"],
    category: 'specialty-tapes',
    industries: ['automotive-wire-harness'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/yellow%20polyester.webp'],
    seo: { title: 'Yellow Polyester Tape | High-Temp Masking & Splicing', description: 'Durable yellow polyester tape with silicone adhesive for high-temperature masking, splicing, and color-coding. Clean removal and excellent chemical resistance.' }
  },
  {
    id: 'glow-in-dark-marking-tapes',
    name: 'Glow in Dark Marking Tapes',
    shortDescription: 'High-performance photoluminescent tapes for marking egress routes, stairs, and emergency equipment. Provides a long-lasting glow in blackout conditions for enhanced safety.',
    description: "Glow in Dark Marking Tapes are a crucial safety component for any facility, providing a reliable, non-electric light source during power failures or emergencies. These tapes absorb energy from ambient light sources (like fluorescent lights or sunlight) and release it as a bright, visible glow in total darkness. This allows personnel to safely navigate escape routes, identify exits, and locate critical safety equipment. \n\n Constructed from durable materials with a strong adhesive backing, our photoluminescent tapes can be applied to a variety of surfaces, including floors, walls, handrails, and stair nosings. They are designed to meet safety regulations for egress path marking and offer a long-lasting, maintenance-free solution to improve building safety and ensure compliance.",
    features: ["High-intensity, long-lasting glow", "Charges quickly under ambient light", "Durable construction resists foot traffic and abrasion", "Strong adhesive for application on multiple surfaces", "Non-toxic and non-radioactive safety solution", "Helps meet building safety code requirements"],
    uses: ["Marking evacuation routes and corridors", "Outlining stair treads and handrails", "Highlighting emergency exit doors", "Identifying fire extinguishers and first aid stations", "Low-level egress pathway marking in hotels and offices"],
    category: 'safety-tapes',
    industries: ['surface-protection'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/glowindark%20marking.webp'],
    seo: { title: 'Glow in the Dark Tape for Egress & Safety Marking', description: 'Ensure safety during power outages with our photoluminescent Glow in the Dark Tape. Charges in ambient light to mark escape routes, exits, and stairs.' }
  },
  {
    id: 'heavy-duty-anti-skid-tape',
    name: 'Heavy Duty Anti Skid Tape',
    shortDescription: 'An exceptionally durable anti-skid tape with a large, coarse mineral grit surface. Designed to provide maximum traction in the most demanding industrial environments with heavy foot and vehicle traffic.',
    description: "When standard anti-skid solutions aren't enough, our Heavy Duty Anti Skid Tape provides superior slip resistance for the toughest conditions. This tape features an extra-coarse, oversized mineral abrasive coating bonded to a thick polymer backing, creating an extremely durable, high-traction surface. It is engineered to withstand heavy rolling traffic, including forklifts and pallet jacks, as well as constant, heavy foot traffic. \n\n The aggressive adhesive system creates a powerful, long-lasting bond to surfaces like aIULwzQ_QkPKQcGw/ptef%20fiberglass%20with%20silicone%20adhesive.webp`e, metal, and sealed wood, both indoors and outdoors. It is resistant to water, grease, and chemicals, ensuring reliable performance in workshops, loading docks, and manufacturing floors, and outdoor ramps. This tape is the ultimate solution for preventing slips and falls in high-risk, high-traffic areas.",
    features: ["Extra-coarse mineral abrasive for maximum traction", "Engineered to withstand heavy vehicle and foot traffic", "Superior resistance to water, grease, and chemicals", "Aggressive adhesive for a durable, long-term bond", "Thick, heavy-duty polymer backing for longevity", "Ideal for demanding industrial and outdoor applications"],
    uses: ["Loading docks and forklift traffic areas", "Industrial walkways and production floors", "Outdoor ramps, stairs, and platforms", "Agricultural and construction equipment", "Marine and offshore applications"],
    category: 'safety-tapes',
    industries: ['packaging-logistics'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/anti%20skid.webp'],
    seo: { title: 'Heavy-Duty Anti-Skid Tape for Industrial Floor Safety', description: 'Prevent slips with our industrial-grade Heavy-Duty Anti-Skid Tape. With coarse mineral grit, it\'s ideal for high-traffic walkways, ramps, and loading docks.' }
  },
  {
    id: 'anti-slip-tape-bath-shower',
    name: 'Anti-Slip Tape for Bath and Shower',
    shortDescription: 'A clear, waterproof anti-slip tape with a fine, non-abrasive texture. Provides safe, comfortable footing in wet areas like bathtubs, showers, and pool decks without scratching skin.',
    description: "Enhance safety in wet, slippery areas with our Anti-Slip Tape for Bath and Shower. Unlike coarse industrial tapes, this product features a unique, fine-textured surface that is comfortable for bare feet while providing excellent slip resistance. Its waterproof construction and strong, mold-resistant adhesive ensure it stays firmly in place even when constantly exposed to water, soap, and shampoo. \n\n The tape's transparent design allows it to blend seamlessly with the surface of your tub, shower, or tiles, preserving the aesthetic of your bathroom. It is easy to apply and provides immediate peace of mind for families, seniors, and anyone looking to prevent dangerous slips and falls in the home.",
    features: ["Fine, non-abrasive texture is comfortable on bare feet", "Completely waterproof and mold-resistant", "Strong adhesive designed for wet environments", "Transparent design blends with any decor", "Easy peel-and-stick application", "Helps prevent slips and falls in bathrooms and pools"],
    uses: ["Bathtubs and shower floors", "Poolside areas and decks", "Locker rooms and spas", "Stairs and entryways in wet areas", "Boat decks and ladders"],
    category: 'safety-tapes',
    industries: ['surface-protection'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/anti%20slip%20bathroom.webp'],
    seo: { title: 'Anti-Slip Tape for Bath & Shower | Waterproof Safety Treads', description: 'Prevent slips in wet areas with our clear, non-abrasive anti-slip tape. Comfortable for bare feet and perfect for bathtubs, showers, and pools.' }
  },
  {
    id: 'hot-melt-tissue-tape',
    name: 'Hot-Melt Tissue Tapes',
    shortDescription: 'An economical double-sided tissue tape with a powerful hot-melt rubber adhesive. Delivers aggressive initial tack for fast-paced bonding of paper, cardboard, and lightweight plastics.',
    description: "Hot-Melt Tissue Tapes are a high-performance bonding solution engineered for speed and efficiency. They feature a lightweight tissue paper carrier coated on both sides with an aggressive, synthetic rubber hot-melt adhesive. This combination delivers an exceptionally high initial tack, creating an instant bond on contact, which is ideal for fast-paced production and packaging lines. \n\n This tape exhibits excellent adhesion to a wide range of materials, including aIULwzQ_QkPKQcGw/Red-PVC-Non-Adhesive-Tape.webp`per, cardboard, fabrics, and various plastics. Its conformable nature allows it to bond well to slightly irregular surfaces. While not intended for high-temperature or UV-exposed applications, it provides a strong, reliable, and cost-effective bond for general-purpose mounting, splicing, and laminating indoors.",
    features: ["Aggressive hot-melt adhesive for very high initial tack", "Cost-effective for high-volume applications", "Bonds well to aIULwzQ_QkPKQcGw/Red-PVC-Non-Adhesive-Tape.webp`per, cardboard, and plastics", "Conformable tissue carrier", "Easy to tear by hand for quick application", "Ideal for automated or manual dispensing"],
    uses: ["High-speed splicing of aIULwzQ_QkPKQcGw/Red-PVC-Non-Adhesive-Tape.webp`per and film webs", "Core starting and end tabbing of aIULwzQ_QkPKQcGw/Red-PVC-Non-Adhesive-Tape.webp`per rolls", "Mounting of lightweight signs and posters", "Sealing envelopes and mailers", "General assembly in print finishing and packaging"],
    category: 'double-sided-tapes',
    industries: ['packaging-logistics'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/hot%20melt%20tissue%20tape.webp'],
    seo: { title: 'Hot-Melt Double Sided Tissue Tape | High Tack Bonding', description: 'Achieve instant bonds with our Hot-Melt Tissue Tape. Features an aggressive rubber adhesive for high-speed splicing and lightweight mounting applications.' }
  },
  {
    id: 'red-polyester-tape',
    name: 'Red Polyester Tape',
    shortDescription: 'A vibrant red polyester tape featuring a high-temperature silicone adhesive. Perfect for high-visibility splicing, masking, and color-coding in demanding industrial environments.',
    description: "Our Red Polyester Tape combines high performance with high visibility. The bold red color makes it an excellent choice for marking defects, identifying splices, or color-coding components in complex assemblies. The tape is built on a tough polyester film backing, which provides excellent mechanical strength and dimensional stability under high tension and temperature. \n\n The silicone adhesive system ensures reliable performance at temperatures up to 200°C (400°F). It adheres well to difficult surfaces, including silicone-coated materials, and removes cleanly without leaving a sticky residue. This makes it a top choice for masking in powder coating and for splicing release liners where a clean removal is critical.",
    features: ["High-visibility red for marking and coding", "Durable and dimensionally stable polyester backing", "Withstands temperatures up to 200°C (400°F)", "Clean removal silicone adhesive", "High tensile strength for reliable splicing", "Resistant to chemicals and solvents"],
    uses: ["Splicing silicone-coated release liners", "Masking for high-temperature powder coating or anodizing", "Color-coding parts during manufacturing", "Defect flagging in film and aIULwzQ_QkPKQcGw/Red-PVC-Non-Adhesive-Tape.webp`per production", "Leader and trailer tape for web processing"],
    category: 'specialty-tapes',
    industries: ['automotive-wire-harness'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/red-polyester-tape.webp'],
    seo: { title: 'Red Polyester Tape | High Temperature Splicing & Masking', description: 'High-visibility red polyester tape with silicone adhesive. Ideal for high-temp masking, splicing release liners, and industrial color-coding applications.' }
  },
  {
    id: 'double-sided-cloth-tape',
    name: 'Double Sided Cloth Tape',
    shortDescription: 'A powerful double-sided tape with a flexible cloth carrier and aggressive rubber adhesive. Provides a strong, conformable bond for mounting, holding, and carpet installation.',
    description: "Double Sided Cloth Tape is engineered for tough jobs that require both strength and conformability. It features a robust cloth carrier coated on both sides with a high-tack, natural rubber adhesive. This construction allows the tape to adhere strongly to rough, textured, and irregular surfaces where film tapes might fail. \n\n This tape is renowned for its high shear strength and aggressive initial bond, making it ideal for permanent mounting, carpet installation, and heavy-duty holding applications. It can be torn by hand for convenient application, eliminating the need for cutting tools. Its versatility makes it an indispensable tool in exhibition halls, print shops, and for general industrial assembly.",
    features: ["Flexible cloth carrier conforms to irregular surfaces", "Aggressive rubber adhesive provides high initial tack", "High shear strength for heavy-duty applications", "Can be torn by hand for easy application", "Bonds well to a wide variety of materials", "Excellent for temporary carpet holding"],
    uses: ["Temporary and permanent carpet installation", "Mounting printing plates in the print industry", "Heavy-duty splicing of fabrics, vinyl, and films", "General industrial holding and mounting", "Securing materials for CNC machining"],
    category: 'double-sided-tapes',
    industries: ['paper-mills-white-goods'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/double-coated-cloth-tape-581.webp'],
    seo: { title: 'Double Sided Cloth Tape for Mounting & Carpet Laying', description: 'Strong, flexible double-sided cloth tape with aggressive adhesive. Perfect for temporary carpet installation, mounting on rough surfaces, and industrial use.' }
  },
  {
    id: 'acrylic-gel-tape',
    name: 'Acrylic Gel Tape',
    shortDescription: 'A transparent, high-strength acrylic gel tape that creates a virtually invisible bond. An excellent alternative to screws and rivets for mounting signs, trim, and panels.',
    description: "Acrylic Gel Tape is a high-performance bonding solution made from a solid acrylic adhesive. This transparent tape creates a permanent, weatherproof, and durable bond that can replace mechanical fasteners for a clean, smooth aesthetic. Its viscoelastic nature allows it to absorb shock and impact, distributing stress evenly across the bond line for superior strength. \n\n This tape excels at bonding a wide variety of materials, including glass, metal, and plastics like acrylic and polycarbonate. It is resistant to UV light, moisture, and temperature extremes, making it suitable for both indoor and outdoor applications. It is the preferred choice for mounting signage, architectural panels, and automotive trim where a strong, invisible bond is required.",
    features: ["Transparent for virtually invisible bonding", "High-strength bond can replace mechanical fasteners", "Excellent weather, UV, and temperature resistance", "Viscoelastic properties absorb shock and impact", "Creates a permanent waterproof seal", "Bonds to metal, glass, and most plastics"],
    uses: ["Mounting signs and nameplates", "Attaching automotive body side moldings and trim", "Bonding architectural glass and panels", "Assembling electronic display screens", "Permanent bonding of decorative elements"],
    category: 'double-sided-tapes',
    industries: ['electrical-electronics'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/aAcrylic%20Gel%20Tape%20(1).webp'],
    seo: { title: 'Clear Acrylic Gel Tape | High-Strength Double Sided Bond', description: 'A transparent, heavy-duty acrylic gel tape for permanent bonding. An ideal replacement for screws and rivets in signage, automotive, and construction.' }
  },
  {
    id: 'aluminium-glass-tape-fr-grade',
    name: 'Aluminium Glass Tape - FR Grade',
    shortDescription: 'A fire-retardant tape combining aluminum foil with a glass cloth backing. Provides exceptional strength and thermal insulation for high-temperature sealing in HVAC and marine applications.',
    description: "Our Aluminium Glass Tape - FR Grade is a premium thermal insulation tape designed for critical safety applications. It consists of a high-tensile glass cloth backing laminated to a reflective aluminum foil, and is coated with a high-performance, fire-retardant adhesive. This construction provides exceptional strength, abrasion resistance, and high-temperature performance. \n\n The reflective foil surface blocks radiant heat, while the glass cloth provides a robust barrier against extreme temperatures and flame. This tape is specifically designed for sealing seams and joints on fire-retardant insulation materials in HVAC systems, shipbuilding, and industrial construction. It ensures system integrity and meets stringent fire safety standards.",
    features: ["Fire-Retardant (FR) adhesive meets safety standards", "High-strength glass cloth backing for durability", "Reflective aluminum foil surface blocks radiant heat", "Excellent thermal insulation properties", "High tensile strength and puncture resistance", "Ideal for sealing FR-grade insulation"],
    uses: ["Sealing joints on fire-retardant HVAC duct insulation", "Marine and offshore insulation applications", "Protecting cables and hoses from high heat sources", "Aerospace applications for thermal management", "High-temperature industrial sealing"],
    category: 'specialty-tapes',
    industries: ['hvac-insulation'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/aluminium%20fr%20grade.webp'],
    seo: { title: 'FR Grade Aluminium Glass Tape | Fire Retardant Insulation', description: 'A fire-retardant aluminum glass cloth tape for high-temperature sealing. Ideal for HVAC, marine, and industrial applications requiring heat resistance.' }
  },
  {
    id: 'pvc-pipe-wrapping-tape-no-adhesive',
    name: 'PVC Pipe Wrapping Tape Without Adhesive',
    shortDescription: 'A durable, non-adhesive PVC film for protecting pipes and cables. Applied with tension, it creates a tough, moisture-resistant barrier for bundling and insulation.',
    description: "This specialized PVC Pipe Wrapping Tape is designed without an adhesive backing, relying on tension and its inherent elasticity to create a secure wrap. It is a clean and efficient solution for bundling, insulating, and protecting pipes, conduits, and wire harnesses without leaving any sticky residue behind. Its non-adhesive nature allows for easy repositioning during application and clean removal when needed. \n\n The tough PVC material provides excellent resistance to moisture, abrasion, and chemicals, making it suitable for a variety of environments. It is commonly used in the automotive industry for wrapping wire harnesses and in the plumbing and HVAC trades for protecting insulated pipes from mechanical damage. The tape clings to itself as it is stretched, forming a solid, cohesive sheath.",
    features: ["Non-adhesive design leaves no residue", "Applied by stretching to create a tight wrap", "Durable PVC material is moisture and abrasion resistant", "Excellent for bundling and mechanical protection", "Flexible and highly conformable", "Clean removal and repositionable"],
    uses: ["Wrapping automotive wire harnesses", "Protecting thermal insulation on pipes (e.g., air conditioning lines)", "Bundling hoses, cables, and tubes", "Color-coding and identification", "Providing a protective outer layer for underground pipes"],
    category: 'specialty-tapes',
    industries: ['automotive-wire-harness'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/Red-PVC-Non-Adhesive-Tape.webp'],
    seo: { title: 'Non-Adhesive PVC Pipe Wrapping Tape | Residue-Free', description: 'Durable, non-adhesive PVC tape for wrapping pipes, hoses, and wire harnesses. Creates a residue-free, moisture-resistant protective layer.' }
  },
  {
    id: 'glass-cloth-tape',
    name: 'Glass Cloth Tape',
    shortDescription: 'A high-tensile strength tape made from woven fiberglass cloth with a silicone adhesive. Offers excellent abrasion resistance and performance in high-temperature applications.',
    description: "Glass Cloth Tape is engineered for extreme durability and high-temperature performance. Its woven fiberglass backing provides exceptional tensile strength and dimensional stability, ensuring it will not shrink, stretch, or burn. This makes it a superior choice for applications involving high heat and significant mechanical stress. \n\n Coated with a high-temperature silicone adhesive, this tape provides a strong, reliable bond that holds firm even at elevated temperatures up to 260°C (500°F). It offers excellent abrasion resistance, making it ideal for protecting surfaces, bundling heavy components, and providing permanent seals in demanding industrial environments like metalworking, aerospace, and electrical maintenance.",
    features: ["Woven fiberglass backing for superior tensile strength", "High-temperature silicone adhesive (up to 260°C)", "Excellent abrasion and puncture resistance", "Will not shrink, stretch, or burn", "Clean removal after high-heat exposure", "Provides reliable permanent sealing"],
    uses: ["High-temperature duct and seam sealing", "Plasma and flame spray masking", "Wrapping high-voltage coils and cables", "Hot spot protection in industrial ovens", "Reinforcing and repairing mechanical components"],
    category: 'specialty-tapes',
    industries: ['hvac-insulation'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/glass%20cloth%20tape.webp'],
    seo: { title: 'High-Temperature Glass Cloth Tape | Abrasion Resistant', description: 'A high-strength glass cloth tape with silicone adhesive for extreme temperature and abrasion resistance. Ideal for industrial sealing, masking, and repair.' }
  },
  {
    id: 'glass-cloth-tape-fr-grade',
    name: 'Glass Cloth Tape – FR Grade',
    shortDescription: 'A high-performance glass cloth tape featuring a fire-retardant adhesive system. Designed for critical applications in aerospace, marine, and construction where flame resistance is mandatory.',
    description: "Our FR Grade Glass Cloth Tape provides the ultimate in safety and performance for high-risk environments. It combines the inherent strength and heat resistance of a woven fiberglass cloth backing with a specialized, fire-retardant adhesive. This tape is engineered to not only withstand high temperatures but also to resist catching fire and to self-extinguish if exposed to flame. \n\n This makes it an essential material for applications where fire safety is paramount. It is used extensively for sealing and seaming fire-retardant insulation, wrapping cables and harnesses in aerospace and marine applications, and for MRO (Maintenance, Repair, and Operations) in these critical sectors.",
    features: [
        "Specialized fire-retardant adhesive system",
        "Self-extinguishing properties for enhanced safety",
        "Maintains high tensile strength at elevated temperatures",
        "Excellent abrasion and puncture resistance",
        "Complies with stringent flame resistance standards"
    ],
    uses: [
        "Sealing fire-retardant insulation panels and ducts",
        "Cable and wire harness wrapping in aerospace and marine",
        "Masking and protection in welding operations",
        "Over-wrapping for thermal insulation in critical areas"
    ],
    category: 'specialty-tapes',
    industries: ['hvac-insulation', 'automotive-wire-harness'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/fr-grade-glass-cloth-tape.webp'],
    seo: { 
        title: 'Fire Retardant Glass Cloth Tape (FR Grade)', 
        description: 'FR Grade glass cloth tape with a fire-retardant adhesive for critical safety applications in aerospace, marine, and high-temperature industrial environments.' 
    }
  },
  {
    id: 'xlpe-foam-tapes',
    name: 'XLPE Foam Tapes',
    shortDescription: 'Cross-linked polyethylene foam tapes for superior sealing and insulation in HVAC applications.',
    features: ['Closed-cell cross-linked polyethylene foam', 'Excellent thermal insulation properties', 'Resistant to moisture and chemicals', 'Durable and flexible'],
    uses: ['HVAC duct insulation and sealing', 'Pipe lagging and insulation', 'Weatherstripping for doors and windows', 'Automotive sealing applications'],
    category: 'double-sided-tapes',
    industries: ['hvac-insulation'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/XLPE-FOAM-TAPES.webp'],
    seo: { title: 'XLPE Foam Tapes | High-Performance Insulation Tape', description: 'Durable XLPE foam tapes for superior thermal insulation and sealing in HVAC, plumbing, and automotive industries.' }
  },
  {
    id: 'filament-tapes',
    name: 'Filament Tapes',
    shortDescription: 'High-tensile strength tape reinforced with fiberglass filaments for heavy-duty bundling and strapping.',
    features: ['Reinforced with fiberglass filaments', 'Extremely high tensile strength', 'Resistant to splitting and tearing', 'Aggressive adhesive for secure bundling'],
    uses: ['Strapping and palletizing heavy boxes', 'Bundling pipes, lumber, and other materials', 'Reinforcing shipping containers', 'Appliance component securing'],
    category: 'specialty-tapes',
    industries: ['packaging-logistics'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/filament%20tape.webp'],
    seo: { title: 'Filament Tapes | Heavy-Duty Strapping Tape', description: 'High-strength filament tapes reinforced with fiberglass, ideal for heavy-duty bundling, strapping, and palletizing.' }
  },
  {
    id: 'ez-application-tape',
    name: 'EZ Application Tape',
    shortDescription: 'A user-friendly application tape for transferring vinyl graphics and decals with ease.',
    features: ['Medium-tack adhesive for clean transfer', 'Lays flat for easy application', 'Residue-free removal', 'Available in aIULwzQ_QkPKQcGw/Red-PVC-Non-Adhesive-Tape.webp`per or film backing'],
    uses: ['Transferring vinyl lettering and logos', 'Sign making and graphics industry', 'Protecting digital prints', 'Vehicle graphics application'],
    category: 'specialty-tapes',
    industries: ['packaging-logistics'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/ez-application-tape.webp'],
    seo: { title: 'EZ Application Tape | Vinyl Graphics Transfer Tape', description: 'Easy-to-use application tape for clean and simple transfer of vinyl graphics, decals, and lettering.' }
  },
  {
    id: 'kraft-paper-tape',
    name: 'Kraft Paper Tape',
    shortDescription: 'An eco-friendly, self-adhesive aIULwzQ_QkPKQcGw/Red-PVC-Non-Adhesive-Tape.webp`per tape for light-duty packaging and carton sealing.',
    features: ['Made from renewable kraft aIULwzQ_QkPKQcGw/Red-PVC-Non-Adhesive-Tape.webp`per', 'Self-adhesive for easy application', 'Recyclable and biodegradable', 'Good for general-purpose carton sealing'],
    uses: ['Light-duty box sealing', 'Picture framing', 'Crafts and packaging', 'Eco-conscious shipping'],
    category: 'specialty-tapes',
    industries: ['packaging-logistics'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/kraft%20tape.webp'],
    seo: { title: 'Kraft Paper Tape | Self-Adhesive Eco-Friendly Tape', description: 'A self-adhesive kraft aIULwzQ_QkPKQcGw/Red-PVC-Non-Adhesive-Tape.webp`per tape for easy, eco-friendly packaging and sealing of light-duty cartons.' }
  },
  {
    id: 'reinforcement-kraft-paper-tape',
    name: 'Reinforcement Kraft Paper Tape',
    shortDescription: 'Water-activated kraft aIULwzQ_QkPKQcGw/Red-PVC-Non-Adhesive-Tape.webp`per tape reinforced with fiberglass for superior strength and security.',
    features: ['Water-activated adhesive creates a permanent bond', 'Reinforced with strong fiberglass threads', 'Tamper-evident seal', 'Ideal for heavy-duty packaging'],
    uses: ['Sealing heavy and oversized cartons', 'High-security shipping', 'Reinforcing boxes for transport', 'Demanding packaging applications'],
    category: 'specialty-tapes',
    industries: ['packaging-logistics'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/reinforced-paper-tapes1.webp'],
    seo: { title: 'Reinforced Kraft Paper Tape | Water-Activated Gummed Tape', description: 'Secure your heavy shipments with our reinforced, water-activated kraft aIULwzQ_QkPKQcGw/Red-PVC-Non-Adhesive-Tape.webp`per tape. Provides a strong, tamper-evident seal.' }
  },
  {
    id: 'water-activated-kraft-paper-tape',
    name: 'Water-Activated Kraft Paper Tape',
    shortDescription: 'Standard water-activated gummed tape that creates a strong, tamper-evident bond with cardboard.',
    features: ['Water-activated adhesive penetrates carton fibers', 'Creates a permanent, tamper-evident seal', 'Recyclable and eco-friendly', 'Requires a dispenser for moistening'],
    uses: ['High-volume carton sealing', 'Secure packaging for shipping', 'Eco-conscious fulfillment centers', 'Picture framing'],
    category: 'specialty-tapes',
    industries: ['packaging-logistics'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/water%20activated%20kraft%20tape.webp'],
    seo: { title: 'Water-Activated Kraft Paper Tape | Gummed Packing Tape', description: 'Our water-activated kraft aIULwzQ_QkPKQcGw/Red-PVC-Non-Adhesive-Tape.webp`per tape (gummed tape) creates a secure, tamper-evident seal on cartons. An eco-friendly packaging solution.' }
  },
  {
    id: 'adhesive-cloth-tape',
    name: 'Adhesive Cloth Tape',
    shortDescription: 'A versatile, single-sided cloth tape with a strong adhesive for binding, repairing, and general-purpose use.',
    features: ['Strong and durable cloth backing', 'High-tack adhesive bonds to multiple surfaces', 'Conformable and flexible', 'Can be torn by hand'],
    uses: ['Bookbinding and repairs', 'Heavy-duty bundling', 'Gaffer tape applications in events', 'General-purpose repairs and sealing'],
    category: 'specialty-tapes',
    industries: ['paper-mills-white-goods'],
    images: ['https://file.garden/aIULwzQ_QkPKQcGw/cloth-adhesive-tape-500x500%20(1).webp'],
    seo: { title: 'Adhesive Cloth Tape | Multi-Purpose Repair & Binding Tape', description: 'A strong, versatile single-sided cloth tape for bookbinding, heavy-duty repairs, and general-purpose applications.' }
  }
];
