import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const outDir = path.join(process.cwd(), 'src/data/locations');
await mkdir(outDir, { recursive: true });

const locations = [
  {
    slug: 'coimbatore',
    city: 'Coimbatore',
    district: 'Coimbatore',
    metaTitle: 'Waterproofing Contractors in Coimbatore | City-Wide Leak Repair',
    metaDescription: 'Trusted waterproofing contractors in Coimbatore city. Terrace, bathroom, basement & PU injection leak repair across Peelamedu, RS Puram, Gandhipuram & more.',
    h1: 'Professional Waterproofing Contractors in Coimbatore',
    tagline: 'Comprehensive terrace, bathroom, basement, and concrete leakage solutions tailored for residential villas, apartment societies, and commercial buildings across Coimbatore.',
    summary: 'Expert waterproofing services across all major localities in Coimbatore city, delivering prompt site inspections and durable leak-proof solutions.',
    intro: [
      'As Tamil Nadu’s leading industrial and commercial hub, Coimbatore is characterized by a dense mix of multi-storey residential complexes, independent villas, corporate offices, and educational campuses. The city’s unique geographical position near the Palghat Gap exposes structures to heavy rains from both the south-west and north-east monsoon seasons, followed by hot, dry summer periods.',
      'This intense alternation of scorching sun and tropical rain causes severe thermal expansion and contraction cycles on flat RCC roof slabs. Without high-grade elastomeric waterproofing and crack bridging, roof slabs develop hairline fissures that allow rainwater to seep down into living rooms, corridors, and office spaces.',
      'Coimbatore Waterproofing Experts delivers systematic leak detection and engineered waterproofing systems across the entire city. From Peelamedu and Gandhipuram to RS Puram and Saravanampatti, our field technicians conduct comprehensive on-site inspections to diagnose the exact root cause of water ingress before proposing durable chemical and membrane solutions.',
    ],
    considerations: {
      heading: 'Coimbatore Climate & Building Construction Factors',
      intro: 'Local building typologies and weather patterns shape how waterproofing systems must be designed in Coimbatore:',
      items: [
        {
          title: 'Dual Monsoon Exposure',
          text: 'Coimbatore receives substantial rainfall during the North-East Monsoon (October to December) as well as wind-driven showers from the South-West Monsoon. Roofs and exterior facades must withstand prolonged moisture exposure without coating degradation.',
        },
        {
          title: 'Summer Slab Thermal Shock',
          text: 'Summer daytime temperatures frequently exceed 38°C, heating concrete slabs and creating significant expansion. Waterproofing membranes must possess high elongation properties (>300%) to bridge movement without tearing.',
        },
        {
          title: 'Apartment Sunken Slab & Multi-Storey Plumbing',
          text: 'High-density apartment complexes in areas like Peelamedu, Singanallur, and Vadavalli frequently suffer from inter-floor bathroom leakage. Our specialized no-tile-demolition epoxy grouting and PU injection methods resolve these issues without damaging expensive interior decor.',
        },
        {
          title: 'Commercial Basement Hydrostatic Pressure',
          text: 'Multi-level underground parking facilities in central commercial districts experience seasonal water table rise, necessitating heavy-duty negative-side crystalline barriers and high-pressure chemical grouting.',
        },
      ],
    },
    services: [
      {
        slug: 'terrace-waterproofing',
        note: 'High-SRI elastomeric coatings designed to withstand heavy Coimbatore monsoon showers while reflecting intense summer rooftop heat.',
      },
      {
        slug: 'bathroom-waterproofing',
        note: 'Clean, no-demolition epoxy tile joint grouting and sanitary collar sealing to resolve apartment ceiling leakage without breaking tiles.',
      },
      {
        slug: 'pu-injection-grouting',
        note: 'Instant stoppage of active water leaks in commercial basements, lift pits, and concrete retaining walls across the city.',
      },
      {
        slug: 'epoxy-flooring',
        note: 'Seamless, high-strength industrial and commercial flooring for engineering workshops, car parks, and manufacturing facilities.',
      },
      {
        slug: 'thermal-insulation',
        note: 'Cool roof heat-reflective coatings to reduce top-floor ceiling temperatures in Coimbatore homes and offices.',
      },
      {
        slug: 'crack-filling',
        note: 'Systematic routing and elastomeric sealing for exterior wall plaster cracks and dynamic slab movement fissures.',
      },
      {
        slug: 'concrete-spalling-repair',
        note: 'Restoring crumbling concrete ceilings and corroded rebar on older residential and institutional buildings.',
      },
    ],
    areas: {
      heading: 'Localities We Serve Across Coimbatore',
      text: 'Our technical teams regularly conduct site inspections and execute waterproofing contracts across all major Coimbatore neighborhoods, including:',
      list: [
        'Peelamedu & Hopes College',
        'Gandhipuram & Ram Nagar',
        'RS Puram & Saibaba Colony',
        'Saravanampatti & Keeranatham',
        'Singanallur & Ramanathapuram',
        'Vadavalli & Thondamuthur Road',
        'Kovaipudur & Kuniyamuthur',
        'Ganapathy & Avarampalayam',
        'Sowripalayam & Udayampalayam',
        'Kalapatti & Civil Aerodrome Post',
        'Sundarapuram & Kurichi',
        'Thudiyalur & Vellakinar',
      ],
    },
    faqs: [
      {
        q: 'How quickly can your team inspect a site in Coimbatore?',
        a: 'We schedule site inspections across Coimbatore city within 24 to 48 hours of your call or WhatsApp inquiry. Our technician evaluates leakage points, measures moisture, and provides a clear technical recommendation.',
      },
      {
        q: 'Do you work on large apartment complexes and commercial buildings in Coimbatore?',
        a: 'Yes. We cater to individual residential villas, multi-tenant residential apartment welfare associations, educational institutions, and corporate commercial spaces across the district.',
      },
      {
        q: 'Can bathroom ceiling leakage in an apartment be fixed without bothering the upstairs flat?',
        a: 'If the upstairs resident permits simple epoxy regrouting, the issue is permanently fixed from above without tile demolition. If access is restricted, we can perform negative-side high-pressure PU injection directly into the ceiling slab cracks from the lower flat to block water flow.',
      },
      {
        q: 'What warranty or service assurance do you provide for terrace waterproofing in Coimbatore?',
        a: 'We provide clear service assurances based on the specific material system selected (e.g., elastomeric acrylic vs. polyurethane liquid membrane) and conduct ponding water tests upon completion to confirm complete watertightness.',
      },
    ],
    nearby: ['pollachi', 'tiruppur', 'udumalpet'],
  },
  {
    slug: 'pollachi',
    city: 'Pollachi',
    district: 'Coimbatore',
    metaTitle: 'Waterproofing Services in Pollachi | Local Specialists & Inspection',
    metaDescription: 'Local waterproofing experts based in Pollachi. Terrace, roof, bathroom & sump leakage repair in Pollachi, Anaimalai & Kinathukadavu. Free site inspection.',
    h1: 'Reliable Waterproofing Services in Pollachi & Anaimalai',
    tagline: 'Headquartered in Pollachi: Expert terrace, clay tile roof, agricultural sump, and building moisture protection for homes, estates, and commercial facilities.',
    summary: 'Our direct home base in Pollachi provides rapid site inspections and proven waterproofing solutions across Pollachi, Anaimalai, and Kinathukadavu.',
    intro: [
      'With our primary operational office located on Bathrakalliamman Kovil Street in Suleeswaranpatti, Pollachi, Coimbatore Waterproofing Experts is proud to serve as the local community’s most trusted building protection partner. Our technicians live and work in the Pollachi region, giving us intimate, first-hand knowledge of local construction techniques and climatic challenges.',
      'Situated at the scenic foothills of the Anaimalai range, Pollachi experiences heavy precipitation during the South-West Monsoon, accompanied by gusty winds that drive rain against pitched tiled roofs, exterior parapet walls, and exposed building faces. High groundwater tables in agricultural zones also exert significant moisture pressure on domestic sumps and farm structures.',
      'Because our team is locally based, we provide prompt on-site assessments for homeowners, coconut processing facilities, educational institutions, and estate bungalows across Pollachi town, Anaimalai, Kinathukadavu, Kottur, and neighboring rural centers.',
    ],
    considerations: {
      heading: 'Pollachi Western Ghats Foot-Hill Climate & Local Factors',
      intro: 'Waterproofing in Pollachi requires specific adaptations due to local topography and agriculture:',
      items: [
        {
          title: 'Heavy South-West Monsoon Downpours',
          text: 'Pollachi’s proximity to the Western Ghats brings heavy, driving rains from June through September. Roof drainage lines, chajjas, and parapet junctions must be thoroughly waterproofed and filleted to avoid water accumulation.',
        },
        {
          title: 'Clay Tile & Sloped Roof Maintenance',
          text: 'Many traditional homes and estate bungalows in Pollachi and Anaimalai feature Mangalore clay tile roofs. Cracked tiles, displaced ridges, and eroded mortar require specialized water-repellent silane sealers and flexible polymer bedding.',
        },
        {
          title: 'High Groundwater Tables & Sump Seepage',
          text: 'Proximity to agricultural canals and rivers creates elevated seasonal water tables. Underground drinking water sumps require bidirectional crystalline barriers to prevent dirty groundwater infiltration.',
        },
        {
          title: 'Coconut Processing & Agro-Industrial Units',
          text: 'Coir manufacturing units, oil extraction mills, and food processing facilities around Pollachi require chemical-resistant, dust-free epoxy flooring and protective wall coatings.',
        },
      ],
    },
    services: [
      {
        slug: 'terrace-waterproofing',
        note: 'Heavy-duty elastomeric waterproofing tailored for flat RCC terraces exposed to intense South-West monsoon rainfall.',
      },
      {
        slug: 'roof-waterproofing',
        note: 'Specialized ridge repointing, underlay sealing, and silane water-repellent treatments for Mangalore clay tile and sheet roofs.',
      },
      {
        slug: 'water-tank-waterproofing',
        note: 'Potable water-safe coatings for domestic overhead tanks and underground sumps in town and agricultural farmhouses.',
      },
      {
        slug: 'bathroom-waterproofing',
        note: 'No-demolition epoxy grouting and plumbing seal rectifications for independent homes and apartments.',
      },
      {
        slug: 'crack-filling',
        note: 'Deep routing and flexible polymer sealing for weather-induced exterior wall plaster cracks.',
      },
      {
        slug: 'pu-injection-grouting',
        note: 'Immediate stopping of high-pressure leaks in concrete sumps, retaining walls, and basements.',
      },
    ],
    areas: {
      heading: 'Serving Pollachi, Anaimalai & Surrounding Taluks',
      text: 'Our Pollachi headquarters enables fast mobilization across all local areas and surrounding agricultural corridors:',
      list: [
        'Suleeswaranpatti (Office Location)',
        'Mahalingapuram & Venkatesa Colony',
        'Anaimalai & Vettaikaranpudur',
        'Kinathukadavu & Kovilpalayam',
        'Kottur & Aliyar Road',
        'Zamin Uthukuli & Negamam',
        'Sethumadai & Topslip Foothills',
        'Pollachi Town & Market Road',
        'Samathur & Jamin Muthur',
        'Achipatti & Vadakkipalayam',
      ],
    },
    faqs: [
      {
        q: 'Where is your office located in Pollachi?',
        a: 'Our operational office is located on Bathrakalliamman Kovil Street, Suleeswaranpatti, Pollachi, Coimbatore District - 642006. Customers can contact us directly via phone or WhatsApp for on-site consultations.',
      },
      {
        q: 'Do you service agricultural farms and estate bungalows in Anaimalai and Valparai foothills?',
        a: 'Yes. We regularly travel to farmhouses, coconut plantations, and estate bungalows in Anaimalai, Sethumadai, and Aliyar to waterproof residential quarters, rainwater sumps, and tiled roofs.',
      },
      {
        q: 'Can you repair leaking Mangalore clay tile roofs without changing all the tiles?',
        a: 'Yes. We replace broken or slipped tiles, clean away moss, repoint the ridge caps with polymer-modified waterproof mortar, and spray penetrating water-repellent siloxanes that make the clay impervious to moisture while preserving its natural look.',
      },
      {
        q: 'Are your water tank waterproofing chemicals safe for well water and borewell sumps?',
        a: 'Absolutely. We only use certified non-toxic, solvent-free polymer cementitious and food-grade epoxy products designed specifically for potable drinking water storage.',
      },
    ],
    nearby: ['coimbatore', 'udumalpet', 'tiruppur'],
  },
  {
    slug: 'udumalpet',
    city: 'Udumalpet',
    district: 'Tiruppur',
    metaTitle: 'Waterproofing Services in Udumalpet | Residential & Roof Leak Repair',
    metaDescription: 'Expert waterproofing services in Udumalpet, Madathukulam & Amaravathi. Flat terrace, clay tile, sump & bathroom leak repair. Free site inspection.',
    h1: 'Waterproofing Services in Udumalpet & Madathukulam',
    tagline: 'Professional building protection for residential homes, agricultural storage sheds, and commercial establishments across Udumalpet and nearby areas.',
    summary: 'Comprehensive waterproofing and heat-reflective roof solutions for properties in Udumalpet, Madathukulam, and the Amaravathi basin.',
    intro: [
      'Udumalpet, located along the southern edge of the Tiruppur district near the scenic Amaravathi reservoir, experiences a distinctive microclimate. Influenced by both the dry rain-shadow plains and gusty seasonal winds sweeping across the Western Ghats wind corridor, buildings here face sharp thermal shifts and periodic torrential rainstorms.',
      'Flat RCC terraces in Udumalpet undergo intense daytime solar heating followed by rapid nighttime cooling. This repetitive thermal cycling causes micro-cracking across roof screeds, allowing heavy monsoon rainwater to penetrate structural slabs and cause severe ceiling dampness in homes and commercial properties.',
      'Coimbatore Waterproofing Experts provides professional waterproofing and thermal insulation services throughout Udumalpet and adjacent taluks like Madathukulam. Our experienced field team brings high-grade elastomeric systems, crack sealants, and sump waterproofing directly to your doorstep.',
    ],
    considerations: {
      heading: 'Udumalpet Environmental & Structural Considerations',
      intro: 'Key environmental factors affecting buildings in the Udumalpet region include:',
      items: [
        {
          title: 'High Thermal Swings & Summer Solar Radiation',
          text: 'Udumalpet experiences intensely hot summer months with strong solar radiation. Uninsulated concrete terraces transfer extreme heat indoors, making cool roof thermal reflective coatings an essential dual-benefit solution alongside waterproofing.',
        },
        {
          title: 'High-Velocity Seasonal Wind Storms',
          text: 'Situated in a major wind-power generation corridor, Udumalpet experiences strong seasonal winds that drive rain sideways under roof tiles and into exterior wall micro-cracks.',
        },
        {
          title: 'Agricultural Rainwater Sumps & Wells',
          text: 'Farms and rural residences in Madathukulam, Dhali, and Kaniyur depend on large underground sumps. Seepage causes loss of precious irrigation or drinking water and must be treated with deep-penetrating crystalline coatings.',
        },
        {
          title: 'Windmill Maintenance & Machine Foundations',
          text: 'Industrial and electrical substations supporting wind energy farms require waterproof transformer pads, cable trenches, and non-shrink grouting for equipment foundations.',
        },
      ],
    },
    services: [
      {
        slug: 'terrace-waterproofing',
        note: 'Seamless elastomeric coatings that resist solar radiation and prevent rainwater pooling on flat residential slabs.',
      },
      {
        slug: 'thermal-insulation',
        note: 'High-SRI cool roof coatings that reflect solar heat and reduce top-floor bedroom temperatures during hot Udumalpet summers.',
      },
      {
        slug: 'roof-waterproofing',
        note: 'Weather-tight sealing for pitched clay tile roofs and corrugated agricultural storage shed roofs.',
      },
      {
        slug: 'water-tank-waterproofing',
        note: 'Certified non-toxic waterproofing for domestic sumps and overhead drinking water tanks.',
      },
      {
        slug: 'crack-filling',
        note: 'Flexible elastomeric filling for exterior wall cracks caused by wind-driven rain and thermal shock.',
      },
      {
        slug: 'bathroom-waterproofing',
        note: 'No-tile-removal epoxy grouting to fix floor leakage and wall dampness in Udumalpet homes.',
      },
    ],
    areas: {
      heading: 'Localities We Cover in & Around Udumalpet',
      text: 'Our mobile technical units execute residential and commercial waterproofing across the entire Udumalpet region, including:',
      list: [
        'Udumalpet Town & Gandhi Nagar',
        'Madathukulam & Kaniyur',
        'Amaravathi Nagar & Dam Area',
        'Dhali & Thirumoorthy Hills Road',
        'Gudimangalam & Poolavadi',
        'Udumalai Palani Road Corridor',
        'Kallapuram & Kurinjeri',
        'Kannivadi & Periyakottai',
      ],
    },
    faqs: [
      {
        q: 'Do you charge for a site inspection in Udumalpet?',
        a: 'We offer free site inspections across Udumalpet and Madathukulam. Our technician visits your property, identifies the leak source, measures the area, and provides a clear written estimate.',
      },
      {
        q: 'Can thermal roof coatings withstand heavy rain after application?',
        a: 'Yes. Our high-performance thermal insulation coatings are formulated with elastomeric acrylic polymers that form a 100% waterproof barrier once cured, resisting heavy rain and UV exposure simultaneously.',
      },
      {
        q: 'How long does a terrace waterproofing project take in Udumalpet?',
        a: 'Most standard residential terraces (1,000 to 1,500 sq ft) are completed within 3 to 4 working days, including surface cleaning, crack routing, primer application, and two coats of elastomeric membrane.',
      },
      {
        q: 'Can you seal leaks in agricultural water sumps without emptying them for weeks?',
        a: 'For concrete sumps, we dewater the tank and complete the preparation, crack treatment, and application of two coats of potable-safe crystalline or polymer coating within 2 to 3 days, allowing quick refill.',
      },
    ],
    nearby: ['pollachi', 'coimbatore', 'tiruppur'],
  },
  {
    slug: 'tiruppur',
    city: 'Tiruppur',
    district: 'Tiruppur',
    metaTitle: 'Waterproofing Services in Tiruppur | Industrial & Factory Waterproofing',
    metaDescription: 'Professional waterproofing & epoxy flooring in Tiruppur. Expert factory shed roof leak repair, basement waterproofing & chemical-resistant floor coatings.',
    h1: 'Industrial & Residential Waterproofing Services in Tiruppur',
    tagline: 'Specialized industrial sheet roof leak repair, chemical-resistant epoxy flooring, and building waterproofing for the knitwear capital of India.',
    summary: 'Comprehensive waterproofing and epoxy flooring solutions engineered for Tiruppur’s textile mills, export factories, commercial hubs, and residences.',
    intro: [
      'As India’s premier knitwear and textile manufacturing hub, Tiruppur presents demanding structural protection requirements. Thousands of textile processing mills, garment export factories, dyeing units, and spinning complexes operate large pre-engineered building (PEB) sheds and concrete facilities with extensive flat roofs.',
      'Roof leaks in a textile factory can ruin valuable fabric inventory, halt sensitive computerized knitting machinery, and cause severe production delays. Furthermore, manufacturing floors face intense abrasion from material trolleys, chemical dye exposure, and forklift movement.',
      'Coimbatore Waterproofing Experts delivers specialized industrial waterproofing and chemical-resistant flooring across Tiruppur, Avinashi, and Palladam. We specialize in metal sheet roof seam waterproofing, valley gutter restoration, heavy-duty epoxy flooring, and residential terrace leak repair.',
    ],
    considerations: {
      heading: 'Tiruppur Industrial & Climate Factors',
      intro: 'Waterproofing and flooring in Tiruppur must address rigorous industrial conditions:',
      items: [
        {
          title: 'Industrial Metal Roof Seam & Fastener Leaks',
          text: 'Factory corrugated metal roofs develop leaks around oxidized J-bolts, overlapping sheet joints, and valley gutters during sudden storms, threatening inventory stored below.',
        },
        {
          title: 'Chemical Dye & Steam Exposure',
          text: 'Textile wet-processing and dyeing environments generate high humidity, chemical vapors, and effluent exposure, requiring chemical-resistant epoxy and anti-corrosive treatments.',
        },
        {
          title: 'Heavy Trolley & Forklift Floor Wear',
          text: 'Textile production floors experience non-stop movement of heavy yarn trolleys and pallet jacks that grind raw concrete into fine dust, requiring durable seamless epoxy flooring.',
        },
        {
          title: 'High Ambient Summer Heat in Metal Sheds',
          text: 'Uninsulated GI and Galvalume roof sheets radiate intense heat into production halls. High-SRI cool roof coatings lower sheet temperatures and improve shop-floor worker comfort.',
        },
      ],
    },
    services: [
      {
        slug: 'roof-waterproofing',
        note: 'Specialized lap seam sealing, J-bolt encapsulation, and valley gutter waterproofing for textile manufacturing sheds.',
      },
      {
        slug: 'epoxy-flooring',
        note: 'Dust-free, seamless, high-durability epoxy floor coatings for garment cutting, stitching, and warehouse floors.',
      },
      {
        slug: 'terrace-waterproofing',
        note: 'Long-lasting elastomeric waterproofing for commercial office blocks and residential houses across Tiruppur.',
      },
      {
        slug: 'pu-injection-grouting',
        note: 'Rapid shut-off of active water leaks in commercial basements, machine pits, and underground storage tanks.',
      },
      {
        slug: 'anti-corrosive-treatment',
        note: 'Rust conversion and protective barrier coatings for structural steel trusses exposed to steam and chemical humidity.',
      },
      {
        slug: 'thermal-insulation',
        note: 'Cool roof coatings applied over industrial metal roofs to lower ambient production floor temperatures.',
      },
    ],
    areas: {
      heading: 'Areas We Serve Across Tiruppur District',
      text: 'Our technical specialists cover all key industrial zones and residential centers in Tiruppur:',
      list: [
        'Tiruppur Town & Kumaran Road',
        'Avinashi & SIPCOT Industrial Area',
        'Palladam & Mangalam Road',
        'Kangeyam Road & Nallur',
        'Dharapuram Road & Chettipalayam',
        'Uthukuli & Perumanallur',
        'Veerapandi & Angeripalayam',
        'KNP Colony & Rayapuram',
      ],
    },
    faqs: [
      {
        q: 'Can you fix leaks on factory metal roofs without halting production?',
        a: 'Yes. All our industrial metal roof waterproofing and seam sealing is executed from the exterior roof surface. Production lines, stitching units, and warehouse operations continue completely uninterrupted below.',
      },
      {
        q: 'How long does an epoxy floor coating take to cure in a factory?',
        a: 'Foot traffic is typically permitted within 24 hours of applying the final topcoat. Full chemical and mechanical cure for forklift and trolley movement requires 48 to 72 hours.',
      },
      {
        q: 'Do you provide residential waterproofing in Tiruppur for houses and apartments?',
        a: 'Yes. In addition to industrial clients, we serve homeowners throughout Tiruppur, Avinashi, and Palladam for terrace waterproofing, bathroom leak repair, and water tank coatings.',
      },
      {
        q: 'How do you repair rusted industrial valley gutters?',
        a: 'We descale loose rust, apply chemical rust converters, prime with zinc-rich anti-corrosion primer, and reinforce the gutter with geosynthetic fabric embedded in heavy-duty elastomeric polyurethane coatings.',
      },
    ],
    nearby: ['coimbatore', 'pollachi', 'udumalpet'],
  },
];

for (const loc of locations) {
  const code = `const location = ${JSON.stringify(loc, null, 2)};\nexport default location;\n`;
  const p = path.join(outDir, `${loc.slug}.js`);
  await writeFile(p, code, 'utf8');
  console.log('✓ Location created:', loc.slug);
}
console.log('All 4 locations created successfully.');
