import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const outDir = path.join(process.cwd(), 'src/data/posts');
await mkdir(outDir, { recursive: true });

const posts = [
  {
    slug: 'terrace-leakage-causes-coimbatore',
    title: 'Common Causes of Terrace Leakage in Coimbatore Buildings',
    metaTitle: 'Causes of Terrace Leakage in Coimbatore | Prevention & Repair',
    metaDescription: 'Discover why flat RCC terraces leak in Coimbatore. Learn how thermal expansion, poor slopes & cracked parapets cause seepage, and how to fix them.',
    excerpt: 'An in-depth analysis of why flat concrete roofs in Coimbatore frequently develop leaks during monsoons, and how property owners can prevent costly ceiling damage.',
    intent: 'Informational',
    category: 'Terrace & Roof',
    datePublished: '2026-11-19',
    dateModified: '2026-11-19',
    readingMinutes: 7,
    relatedServices: ['terrace-waterproofing', 'crack-filling', 'thermal-insulation'],
    cta: {
      service: 'terrace-waterproofing',
      heading: 'Is Your Terrace Leaking or Developing Cracks?',
      text: 'Schedule a free on-site roof inspection with our specialists across Coimbatore and Pollachi before monsoon rains worsen ceiling dampness.',
    },
    body: [
      {
        type: 'p',
        text: 'Reinforced cement concrete (RCC) flat terraces are the most common roofing choice across residential homes, apartments, and commercial complexes in Coimbatore. While concrete provides excellent structural strength, it is inherently a porous material subject to environmental deterioration.',
      },
      {
        type: 'p',
        text: 'Every year, as seasonal rains arrive in Coimbatore, thousands of homeowners discover damp patches on their ceilings, water droplets dripping from ceiling fan housings, and peeling paint along top-floor walls. Understanding the root causes of [terrace waterproofing](/services/terrace-waterproofing/) failures is the first step toward achieving a permanent solution.',
      },
      {
        type: 'h2',
        text: '1. Thermal Expansion and Contraction (Thermal Shock)',
      },
      {
        type: 'p',
        text: 'Coimbatore experiences significant temperature variations throughout the year. During the summer months, rooftop surface temperatures often soar above 50°C during peak afternoon hours under direct solar radiation. As the sun sets, temperatures drop rapidly.',
      },
      {
        type: 'p',
        text: 'This continuous daily cycle of thermal expansion and contraction puts massive tensile strain on rigid concrete slabs and traditional cement plaster screeds. Over time, micro-fissures and hairline cracks develop across the slab. When rains arrive, surface tension draws water into these microscopic channels through capillary action.',
      },
      {
        type: 'callout',
        text: 'Applying a high-SRI [thermal insulation roof coating](/services/thermal-insulation/) significantly reduces slab expansion and contraction, preventing temperature-induced fractures.',
      },
      {
        type: 'h2',
        text: '2. Inadequate Slope and Rainwater Ponding',
      },
      {
        type: 'p',
        text: 'A flat terrace should never be truly flat. Building standards dictate a minimum slope of 1 in 100 (or 1 in 80) toward the rainwater drainage points. Unfortunately, poor craftsmanship during the casting of the weathering course often results in localized low spots or depressions.',
      },
      {
        type: 'ul',
        items: [
          'Stagnant water pools create continuous hydrostatic head pressure over concrete pores.',
          'Standing water accelerates the growth of moss and algae, which degrades cementitious surface layers.',
          'Ponding water dissolves lime and alkaline salts within the concrete, leading to leaching and surface erosion.',
        ],
      },
      {
        type: 'h2',
        text: '3. Parapet Wall Corner Separation (90-Degree Junctions)',
      },
      {
        type: 'p',
        text: 'One of the most vulnerable zones on any terrace is the intersection where the horizontal floor slab meets the vertical brick parapet wall. Because the floor slab and the parapet wall expand at different rates and are made of different materials, a sharp 90-degree corner almost always develops a continuous hairline separation crack.',
      },
      {
        type: 'p',
        text: 'During heavy monsoon storms, water running down the parapet wall flows directly into this corner seam. Without a curved polymer-modified mortar fillet (coving) and elastomeric reinforcement mesh, water readily bypasses the surface screed and enters the structural slab.',
      },
      {
        type: 'h2',
        text: '4. Blocked or Undersized Rainwater Downpipes',
      },
      {
        type: 'p',
        text: 'During peak downpours in Coimbatore, a 1,000 sq ft terrace can receive over 2,500 liters of water in less than an hour. If rainwater pipes are undersized, or if drain mouths become choked with leaves, dust, and windblown debris, rainwater quickly backs up across the entire terrace surface.',
      },
      {
        type: 'p',
        text: 'When water levels rise above the threshold of terrace access doors or parapet weep holes, flooding occurs, submerging vulnerable flashing lines and structural expansion joints.',
      },
      {
        type: 'h2',
        text: '5. Deteriorated Weathering Tiles and Failed Joint Mortar',
      },
      {
        type: 'p',
        text: 'Many older residences in Coimbatore and Pollachi were constructed with terracotta weathering tiles laid over a lime-and-brick-bat (surkhi) layer. While this traditional system offers good thermal insulation, the mortar joints between tiles inevitably crack, erode, and loosen over 5 to 10 years.',
      },
      {
        type: 'p',
        text: 'Once water penetrates between tile joints, it becomes trapped beneath the tiles. Unable to evaporate, this trapped moisture slowly saturates the concrete slab beneath, causing persistent ceiling dampness even days after the rain has stopped.',
      },
      {
        type: 'h2',
        text: 'How to Prevent and Rectify Terrace Leakage',
      },
      {
        type: 'ol',
        items: [
          'Ensure all surface cracks are routed and packed with flexible elastomeric sealants, not rigid cement.',
          'Construct smooth concave mortar coving fillets along all parapet wall junctions.',
          'Clear and inspect all rainwater drain outlets before the onset of monsoon rains.',
          'Apply a multi-coat, UV-resistant elastomeric or polyurethane waterproofing membrane that moves dynamically with the building.',
        ],
      },
      {
        type: 'p',
        text: 'For persistent or severe leaks, consult a specialist before dampness reaches the internal steel rebar and causes structural concrete spalling.',
      },
    ],
  },
  {
    slug: 'how-to-identify-bathroom-leakage',
    title: 'How to Identify Bathroom Leakage Before Severe Structural Damage',
    metaTitle: 'How to Identify Bathroom Leakage | Signs, Causes & Diagnosis',
    metaDescription: 'Learn how to detect hidden bathroom water leakage in your home. Identify damp walls, efflorescence, sunken slab seepage, and no-demolition solutions.',
    excerpt: 'A practical homeowner guide to spotting early warning signs of bathroom water leaks before moisture destroys adjacent walls and weakens ceiling slabs.',
    intent: 'Informational',
    category: 'Bathroom & Interiors',
    datePublished: '2026-11-19',
    dateModified: '2026-11-19',
    readingMinutes: 6,
    relatedServices: ['bathroom-waterproofing', 'pu-injection-grouting', 'crack-filling'],
    cta: {
      service: 'bathroom-waterproofing',
      heading: 'Suspect a Hidden Bathroom Leak in Your Home?',
      text: 'Our technicians identify the exact source of leakage using non-destructive diagnostics and offer clean, no-demolition epoxy waterproofing solutions.',
    },
    body: [
      {
        type: 'p',
        text: 'Bathroom leakage is among the most deceptive plumbing problems in modern residential buildings. Because the vast majority of water pipes and structural concrete slabs are concealed behind glossy ceramic tiles, significant water seepage often goes unnoticed for months until severe secondary damage appears.',
      },
      {
        type: 'p',
        text: 'Catching bathroom leaks in their early stages saves homeowners thousands of rupees in plaster repair, repainting, and potential disputes with downstairs apartment neighbors. Here is how you can spot the warning signs and diagnose the root cause.',
      },
      {
        type: 'h2',
        text: '1. Exterior Wall Dampness and Peeling Paint',
      },
      {
        type: 'p',
        text: 'The clearest sign of bathroom seepage rarely appears inside the bathroom itself. Instead, look at the walls directly adjoining the bathroom—such as bedroom walls, corridor partitions, or walk-in closets. Because masonry bricks and plaster act like sponges, water trapped under bathroom tiles travels horizontally through capillary action.',
      },
      {
        type: 'ul',
        items: [
          'Paint bubbling, blistering, or flaking off near baseboards.',
          'Discoloration or yellowish water tide marks rising up the wall from floor level.',
          'Swelling, warping, or rotting of wooden door frames, baseboards, and built-in wardrobes.',
        ],
      },
      {
        type: 'h2',
        text: '2. White Chalky Powder on Walls (Efflorescence)',
      },
      {
        type: 'p',
        text: 'Have you noticed a white, powdery crystalline crust forming on the plaster outside your bathroom? This phenomenon is known as **efflorescence**. As moisture migrates through brick masonry and concrete, it dissolves soluble minerals and alkaline salts.',
      },
      {
        type: 'p',
        text: 'When this moisture reaches the outer surface and evaporates into the air, the dissolved minerals are left behind, crystallizing into a powdery deposit that repeatedly pushes off any paint applied over it.',
      },
      {
        type: 'h2',
        text: '3. Ceiling Discoloration and Drips in the Flat Below',
      },
      {
        type: 'p',
        text: 'In multi-storey apartment complexes across Coimbatore, bathroom floors are constructed as "sunken slabs"—depressed concrete trays that house plumbing drainage pipes. When the waterproofing barrier inside this sunken slab fails, water collects like a swimming pool over the concrete base.',
      },
      {
        type: 'p',
        text: 'Eventually, water finds cold joints, electrical conduits, or pipe sleeve penetrations, creating brown water stains or active drips on the ceiling of the downstairs neighbor’s bathroom or bedroom.',
      },
      {
        type: 'h2',
        text: '4. How to Determine if the Leak is Plumbing or Tile Seepage',
      },
      {
        type: 'p',
        text: 'Determining whether leakage is caused by a pressurized water supply line or surface drainage seepage is critical to selecting the proper repair approach:',
      },
      {
        type: 'ol',
        items: [
          '**Continuous 24/7 Drip:** If water drips or wall dampness spreads continuously at a steady rate even when no one is using the bathroom, it almost always points to a pressurized plumbing supply pipe leaking inside the wall or slab.',
          '**Intermittent Wetness After Showers:** If dampness worsens exclusively during or shortly after bathroom use, the culprit is typically deteriorated tile grout, leaking drain traps, or failed perimeter sanitary caulking.',
        ],
      },
      {
        type: 'callout',
        text: 'If your tiles are structurally firm, our advanced [bathroom waterproofing](/services/bathroom-waterproofing/) system can seal tile joints using waterproof epoxy resin without breaking or removing your tiles.',
      },
      {
        type: 'h2',
        text: 'Modern No-Demolition Repair Options',
      },
      {
        type: 'p',
        text: 'In the past, fixing bathroom leakage meant demolishing all floor tiles, excavating the sunken sand bed, and redoing plumbing at massive cost and inconvenience. Today, advanced chemical technologies offer clean alternatives:',
      },
      {
        type: 'ul',
        items: [
          '**High-Performance Epoxy Regrouting:** Raking out porous white cement grout and injecting non-shrink, chemical-resistant epoxy resin into all tile joints.',
          '**Penetrating Nano-Sealers:** Invisible hydrophobic chemical sealants that penetrate tile pores and microscopic cracks.',
          '**PU Injection Grouting:** High-pressure chemical foam injected into ceiling cracks from the underside to stop active water transit immediately.',
        ],
      },
    ],
  },
  {
    slug: 'how-pu-injection-grouting-stops-leakage',
    title: 'How PU Injection Grouting Stops Water Leakage Permanently',
    metaTitle: 'How PU Injection Grouting Stops Water Leakage | Step-by-Step',
    metaDescription: 'Understand how high-pressure PU injection grouting stops active water leaks in concrete walls, slabs & basements without demolition. Chemical process explained.',
    excerpt: 'A comprehensive technical look at how high-pressure polyurethane chemical injection halts active water leaks in concrete basements, lift pits, and slabs.',
    intent: 'Informational',
    category: 'Repair Techniques',
    datePublished: '2026-11-19',
    dateModified: '2026-11-19',
    readingMinutes: 8,
    relatedServices: ['pu-injection-grouting', 'basement-waterproofing', 'concrete-spalling-repair'],
    cta: {
      service: 'pu-injection-grouting',
      heading: 'Facing an Active, Running Water Leak in Concrete?',
      text: 'Our high-pressure injection machinery seals running water leaks in basement walls, lift pits, and slabs within seconds without excavation.',
    },
    body: [
      {
        type: 'p',
        text: 'Few building problems are as alarming as watching water actively pour or stream through a crack in a basement retaining wall, an underground water tank, or an elevator pit. Conventional surface-applied waterproof coatings and standard cement mortars are completely useless against active water flow, as the hydraulic pressure washes away the unhardened paste.',
      },
      {
        type: 'p',
        text: 'The civil engineering gold standard for halting active, high-pressure water infiltration is **high-pressure polyurethane (PU) injection grouting**. Here is an engineering overview of how this remarkable technology works and why it provides a permanent seal.',
      },
      {
        type: 'h2',
        text: 'The Chemistry Behind Polyurethane Injection',
      },
      {
        type: 'p',
        text: 'Polyurethane injection resins are liquid prepolymers with low viscosity—often similar in consistency to light engine oil. Their defining characteristic is an instant, aggressive chemical reaction when they encounter water molecules.',
      },
      {
        type: 'p',
        text: 'Upon coming into contact with moisture inside a concrete fissure, the liquid resin initiates a rapid polymerization reaction, releasing carbon dioxide gas that causes the chemical to expand exponentially (between 10 to 25 times its original liquid volume). Within 45 to 90 seconds, the chemical transforms into a dense, resilient, closed-cell rubber foam.',
      },
      {
        type: 'h2',
        text: 'Hydrophobic vs. Hydrophilic Resins',
      },
      {
        type: 'ul',
        items: [
          '**Hydrophobic PU Resins:** These resins require only a small amount of water to trigger their reaction and repel water once cured. They produce a rigid or semi-flexible closed-cell foam with high mechanical strength, making them ideal for heavy, active water leaks in concrete retaining walls.',
          '**Hydrophilic PU Resins:** These formulations absorb surrounding moisture and chemically bind it into their structure, forming a soft, highly flexible elastic gel. Because they maintain continuous elasticity, hydrophilic systems excel in expansion joints and dynamic cracks subjected to ongoing movement.',
        ],
      },
      {
        type: 'h2',
        text: 'The High-Pressure Injection Process Step-by-Step',
      },
      {
        type: 'ol',
        items: [
          '**Crack Mapping and Surface Cleaning:** The leaking crack is cleared of mud, efflorescence, and loose debris to trace its exact path across the concrete.',
          '**Angled Hole Drilling (45 Degrees):** Rather than drilling straight into the crack, technicians drill holes at approximately a 45-degree angle, starting 50 mm to 100 mm away from the crack line. This ensures the drill bit intersects the fracture plane deep in the center of the concrete mass.',
          '**Mechanical Packer Installation:** High-pressure steel packers equipped with rubber expansion sleeves and one-way ball valves are placed into the holes and tightened securely.',
          '**Surface Sealing:** The exposed crack mouth between packers is sealed with rapid-setting hydraulic cement to prevent chemical blowout under high pumping pressure.',
          '**Chemical Injection at High Pressure:** Specialized electric or pneumatic pumps deliver the polyurethane resin into the packers at pressures ranging from 1,000 to 3,000 psi. Pumping continues until pure resin is observed extruding from adjacent packers.',
          '**Packer Removal and Patching:** Once the resin has completely cured into solid elastomeric foam, the metal packer stems are removed and the drill holes are plugged flush with non-shrink structural repair mortar.',
        ],
      },
      {
        type: 'callout',
        text: 'Explore our complete [PU injection grouting service](/services/pu-injection-grouting/) to see how we solve underground leaks in commercial and residential properties across Coimbatore.',
      },
      {
        type: 'h2',
        text: 'Why PU Injection Outperforms Surface Coatings',
      },
      {
        type: 'p',
        text: 'Surface coatings only act as a band-aid on the visible face of concrete; water continues to travel behind them, exerting hydrostatic pressure that eventually causes blistering and detachment. In contrast, high-pressure PU injection fills the entire volumetric depth of the crack through the full thickness of the wall or slab, eliminating the moisture pathway entirely.',
      },
    ],
  },
  {
    slug: 'waterproofing-methods-residential-buildings',
    title: 'Waterproofing Methods for Residential Buildings Explained',
    metaTitle: 'Waterproofing Methods for Residential Buildings | Guide',
    metaDescription: 'A complete guide to residential waterproofing methods in India: cementitious, elastomeric acrylic, polyurethane, bituminous & crystalline systems compared.',
    excerpt: 'An authoritative overview comparing various waterproofing technologies available for residential homes, helping owners choose the right system for roofs, bathrooms, and sumps.',
    intent: 'Informational',
    category: 'Planning & Cost',
    datePublished: '2026-11-19',
    dateModified: '2026-11-19',
    readingMinutes: 9,
    relatedServices: ['terrace-waterproofing', 'bathroom-waterproofing', 'water-tank-waterproofing'],
    cta: {
      service: 'terrace-waterproofing',
      heading: 'Planning a Waterproofing Project for Your Residence?',
      text: 'Contact Coimbatore Waterproofing Experts for clear engineering guidance and site assessment across Coimbatore, Pollachi, and Tiruppur.',
    },
    body: [
      {
        type: 'p',
        text: 'Building or renovating a home in Tamil Nadu involves numerous critical engineering decisions, but few have a greater impact on your property’s long-term health and valuation than **waterproofing**. Water is a silent destroyer of concrete, plaster, and structural steel reinforcement.',
      },
      {
        type: 'p',
        text: 'With so many competing chemical terms and application techniques in the market—from cementitious slurries to polyurethane membranes—homeowners often find it difficult to know which method is right for each specific part of their house. Below is an engineering comparison of the primary residential waterproofing systems.',
      },
      {
        type: 'h2',
        text: '1. Cementitious Waterproofing Systems',
      },
      {
        type: 'p',
        text: 'Cementitious waterproofing is among the most widely used methods in residential construction. These systems are typically two-component products consisting of a specialized blend of Portland cement and graded silica sand, combined with a liquid polymer bonding emulsion (such as acrylic or styrene-butadiene rubber).',
      },
      {
        type: 'ul',
        items: [
          '**Best Suited For:** Internal wet zones such as bathroom sunken slabs, underground concrete water sumps, and internal water retaining structures.',
          '**Advantages:** Exceptional bond strength to concrete, breathable (allows vapor transmission), highly economical, and safe for potable drinking water.',
          '**Limitations:** Rigid or semi-flexible with limited crack-bridging capability; not recommended for exposed outdoor terraces subjected to severe thermal expansion.',
        ],
      },
      {
        type: 'h2',
        text: '2. Liquid Elastomeric Acrylic Waterproofing Membranes',
      },
      {
        type: 'p',
        text: 'Liquid elastomeric acrylic systems are formulated from high-grade acrylic polymers that cure into a seamless, flexible, rubber-like membrane. When reinforced with a non-woven polyester mesh between coats, these systems deliver exceptional durability on flat rooftops.',
      },
      {
        type: 'ul',
        items: [
          '**Best Suited For:** Flat RCC terraces, pitched concrete roofs, exterior parapet walls, and chajjas.',
          '**Advantages:** High elongation (>300%) accommodates building thermal movement without tearing; excellent UV stability; easy maintenance and recoatability.',
          '**Limitations:** Requires careful surface preparation and cannot withstand long-term ponding water unless high-grade polyurethane modifications are present.',
        ],
      },
      {
        type: 'h2',
        text: '3. Polyurethane (PU) Liquid Waterproofing Membranes',
      },
      {
        type: 'p',
        text: 'Polyurethane represents the premium tier of liquid-applied waterproofing. PU coatings cure through reaction with atmospheric moisture to form a monolithic, highly elastic, and mechanically tough protective skin.',
      },
      {
        type: 'ul',
        items: [
          '**Best Suited For:** High-value residential terraces, green roofs, commercial balconies, and areas prone to water ponding.',
          '**Advantages:** Outstanding chemical resistance, superior puncture resistance, handles stagnant ponding water without softening, and maintains flexibility across extreme temperatures.',
          '**Limitations:** Higher material cost; sensitive to concrete substrate moisture during application (substrate moisture must be under 4% to 5%).',
        ],
      },
      {
        type: 'h2',
        text: '4. Crystalline Capillary Waterproofing',
      },
      {
        type: 'p',
        text: 'Unlike surface coatings that form a top barrier film, crystalline waterproofing is an active in-depth treatment. When applied to damp concrete, catalytic chemicals react with free lime and moisture within the concrete pores to form insoluble needle-like crystal structures that permanently block water channels.',
      },
      {
        type: 'ul',
        items: [
          '**Best Suited For:** Basements, foundation retaining walls, elevator pits, and underground rainwater sumps.',
          '**Advantages:** Becomes an integral part of the concrete mass; resists extreme positive and negative hydrostatic pressure; self-heals future micro-cracks up to 0.4 mm.',
          '**Limitations:** Only works on concrete (not effective on brickwork or plaster) and requires moisture to initiate chemical reaction.',
        ],
      },
      {
        type: 'callout',
        text: 'Learn more about how our [water tank waterproofing](/services/water-tank-waterproofing/) utilizes food-grade cementitious and crystalline barriers to protect domestic drinking water.',
      },
      {
        type: 'h2',
        text: 'Summary: Matching the Method to the Location',
      },
      {
        type: 'ol',
        items: [
          '**Exposed Flat Terrace:** Elastomeric Acrylic or Polyurethane Membrane with UV-reflective properties.',
          '**Bathroom Sunken Slab:** Flexible 2-Component Polymer Cementitious Coating or Epoxy Grouting.',
          '**Underground Sump / Overhead Tank:** Food-Grade Cementitious Slurry or Potable-Safe Epoxy Lining.',
          '**Basement Retaining Wall / Lift Pit:** Crystalline Capillary Treatment and PU Injection Grouting.',
        ],
      },
    ],
  },
  {
    slug: 'why-exterior-walls-develop-damp-patches',
    title: 'Why Exterior Walls Develop Damp Patches and How to Fix Them',
    metaTitle: 'Why Exterior Walls Develop Damp Patches | Causes & Solutions',
    metaDescription: 'Find out why exterior walls develop damp patches, paint bubbling & efflorescence. Understand wind-driven rain, plaster cracks & waterproofing remedies.',
    excerpt: 'An investigative guide into why exterior-facing walls develop damp patches and peeling paint during monsoons, and how to stop moisture permanently.',
    intent: 'Informational',
    category: 'Walls & Damp',
    datePublished: '2026-11-19',
    dateModified: '2026-11-19',
    readingMinutes: 7,
    relatedServices: ['crack-filling', 'terrace-waterproofing', 'anti-corrosive-treatment'],
    cta: {
      service: 'crack-filling',
      heading: 'Tired of Damp Patches and Peeling Wall Paint?',
      text: 'Our crack-filling and exterior wall waterproofing experts seal moisture entry points across Coimbatore and Pollachi homes.',
    },
    body: [
      {
        type: 'p',
        text: 'Few things are more frustrating to a homeowner than investing in premium interior wall paints only to watch dark damp patches, bubbling paint films, and chalky white stains ruin the finish after the first monsoon shower.',
      },
      {
        type: 'p',
        text: 'Exterior-facing walls are your building’s primary defense against the elements. When damp patches appear on interior walls, it signals that moisture has successfully penetrated the outer envelope. Identifying the entry mechanism is critical to eliminating dampness permanently.',
      },
      {
        type: 'h2',
        text: '1. Wind-Driven Rain and Plaster Micro-Cracks',
      },
      {
        type: 'p',
        text: 'In Coimbatore, Pollachi, and Udumalpet, monsoon seasons are often accompanied by gusty winds. Wind-driven rain strikes vertical exterior walls with significant kinetic force, pushing water into microscopic fissures that would normally repel gentle vertical showers.',
      },
      {
        type: 'p',
        text: 'Hairline shrinkage cracks in exterior sand-cement plaster act like tiny siphons. Through capillary suction, these cracks pull rainwater inward, saturating the porous clay bricks or concrete hollow blocks beneath.',
      },
      {
        type: 'h2',
        text: '2. Defective Window Frame and Chajja Caulking',
      },
      {
        type: 'p',
        text: 'Another primary entry point is the perimeter joint where aluminum or UPVC window frames meet exterior wall masonry. Because metal/plastic and masonry expand and contract at completely different rates, rigid cement mortar placed around window perimeters quickly cracks.',
      },
      {
        type: 'ul',
        items: [
          'Rainwater cascades down glass panes and runs into unsealed window perimeter gaps.',
          'Missing or improperly cut drip grooves (drip moulds) on the underside of window chajjas allow water to track backward toward the wall.',
          'Water collects inside hollow window sills, eventually seeping down into interior plaster beneath the window.',
        ],
      },
      {
        type: 'h2',
        text: '3. Parapet Wall Cracks and Water Seepage Downwards',
      },
      {
        type: 'p',
        text: 'Many property owners assume dampness near the top of an interior bedroom wall is caused by an external wall crack. In reality, the moisture source is frequently at the top of the parapet wall.',
      },
      {
        type: 'p',
        text: 'If the top copings of parapet walls lack a waterproof plaster wash or continuous coping stone, rainwater soaks down through the vertical core of the brick parapet, spreading into bedroom walls several feet below roof level.',
      },
      {
        type: 'callout',
        text: 'Discover how our [crack-filling services](/services/crack-filling/) systematically open, prime, and seal exterior wall cracks with durable elastomeric compounds.',
      },
      {
        type: 'h2',
        text: '4. Rising Dampness from Foundation Soil',
      },
      {
        type: 'p',
        text: 'If damp patches are confined exclusively to the bottom 1 to 3 feet of ground-floor walls, the cause is often **rising damp**. Ground moisture is drawn upward through foundation brickwork via capillary action, especially where the original Damp Proof Course (DPC) was omitted or breached during construction.',
      },
      {
        type: 'h2',
        text: 'Effective Solutions to Stop Wall Dampness',
      },
      {
        type: 'ol',
        items: [
          '**V-Groove Crack Routing:** Mechanically open all exterior hairline and structural cracks, prime them, and fill with high-elongation elastomeric polymer filler.',
          '**Flexible Window Perimeter Caulking:** Remove failed cement mortar around UPVC and aluminum window frames and inject UV-resistant polyurethane sealant.',
          '**Drip Mould Cutting:** Cut crisp 10 mm drip grooves along the undersides of all window sunshades to break water surface tension.',
          '**Breathable Waterproof Exterior Coating:** Apply two coats of elastomeric exterior waterproof wall coating that repels liquid water while allowing trapped vapor to escape.',
        ],
      },
    ],
  },
  {
    slug: 'epoxy-flooring-benefits-industrial-buildings',
    title: 'Key Benefits of Epoxy Flooring for Industrial & Commercial Buildings',
    metaTitle: 'Epoxy Flooring Benefits for Industrial Buildings | Guide',
    metaDescription: 'Explore the key operational benefits of epoxy flooring for factories, textile mills, warehouses & commercial buildings in Coimbatore and Tiruppur.',
    excerpt: 'An analysis of why manufacturing facilities, textile mills, and warehouses in Coimbatore and Tiruppur rely on epoxy flooring for durability and safety.',
    intent: 'Informational',
    category: 'Industrial',
    datePublished: '2026-11-19',
    dateModified: '2026-11-19',
    readingMinutes: 8,
    relatedServices: ['epoxy-flooring', 'expansion-joint-treatment', 'thermal-insulation'],
    cta: {
      service: 'epoxy-flooring',
      heading: 'Looking to Upgrade Your Industrial or Commercial Floor?',
      text: 'Schedule an on-site floor assessment with our epoxy specialists across Coimbatore, Tiruppur, and Pollachi industrial belts.',
    },
    body: [
      {
        type: 'p',
        text: 'In modern industrial manufacturing and warehousing, the factory floor is one of the most critical structural assets. Every pallet truck movement, forklift transit, component drop, and chemical transfer impacts the concrete floor slab.',
      },
      {
        type: 'p',
        text: 'Across the bustling industrial hubs of Coimbatore and Tiruppur—spanning textile knitting and dyeing mills, automotive foundries, precision CNC machining shops, and logistics warehouses—unprotected concrete floors quickly break down. Investing in high-performance [epoxy flooring](/services/epoxy-flooring/) transforms an ordinary concrete slab into a durable, hygienic, and highly productive operational surface.',
      },
      {
        type: 'h2',
        text: '1. Complete Elimination of Concrete Dusting',
      },
      {
        type: 'p',
        text: 'Raw concrete floors continuously shed a fine, abrasive alkaline powder known as concrete dust under the friction of foot and vehicular traffic. In textile spinning and garment manufacturing facilities around Tiruppur, this airborne dust contaminates clean yarns, stains delicate fabrics, and clogs high-speed knitting needles.',
      },
      {
        type: 'p',
        text: 'In precision engineering workshops, concrete dust settles on electronic controls and motor bearings, causing premature machinery failure. Epoxy coatings create an impervious, monolithic seal that completely eliminates concrete dusting.',
      },
      {
        type: 'h2',
        text: '2. High Mechanical Load and Abrasion Resistance',
      },
      {
        type: 'p',
        text: 'Industrial facility floors must withstand severe compressive loads from heavy storage racks and intense dynamic abrasion from solid-polyurethane forklift tires. Epoxy flooring systems provide exceptional mechanical properties:',
      },
      {
        type: 'ul',
        items: [
          'Compressive strength typically exceeding 60 to 80 N/mm² (more than double the strength of standard concrete).',
          'High abrasion resistance that prevents rutting, gouging, and surface pitting along heavy transit corridors.',
          'Smooth surface transitions that reduce forklift vibration, lowering vehicle maintenance and driver fatigue.',
        ],
      },
      {
        type: 'h2',
        text: '3. Superior Chemical and Fluid Impermeability',
      },
      {
        type: 'p',
        text: 'Bare concrete is porous, acting like a dense sponge that absorbs motor oils, lubricants, coolants, acidic washdowns, and chemical dyes. Over time, absorbed chemicals degrade the cement matrix, soften the concrete, and leave dangerous, slippery stain patches.',
      },
      {
        type: 'p',
        text: 'Epoxy resin formulations create a non-porous chemical barrier that resists automotive fluids, mineral acids, caustic wash chemicals, and industrial detergents, allowing effortless clean-up without permanent stains.',
      },
      {
        type: 'h2',
        text: '4. Enhanced Workplace Safety and Illumination',
      },
      {
        type: 'p',
        text: 'High-gloss epoxy floors possess remarkable light reflectivity, often increasing ambient brightness inside industrial workshops by up to 150% to 300%. This reduces the need for artificial high-bay lighting, directly lowering electricity overheads.',
      },
      {
        type: 'p',
        text: 'Furthermore, epoxy resins facilitate clear industrial floor demarcations—including pedestrian walkways, forklift transit lanes, emergency exit paths, and machine safety zones—which are essential for statutory workplace safety compliance.',
      },
      {
        type: 'callout',
        text: 'For food processing and pharmaceutical facilities, explore our food-grade epoxy flooring that meets strict statutory sanitation requirements.',
      },
      {
        type: 'h2',
        text: '5. Ease of Sanitation and Low Lifecycle Cost',
      },
      {
        type: 'p',
        text: 'Unlike tiled floors with thousands of dirt-harboring grout lines, seamless epoxy floors require only routine damp mopping or automated floor scrubbing to maintain pristine cleanliness. When viewed over a 5 to 10 year operational horizon, the productivity gains, machinery protection, and low maintenance costs make epoxy flooring a remarkably cost-effective asset.',
      },
    ],
  },
  {
    slug: 'prepare-terrace-before-monsoon',
    title: 'How to Prepare Your Terrace Before Monsoon in Coimbatore & Pollachi',
    metaTitle: 'How to Prepare Your Terrace Before Monsoon | Pre-Rain Checklist',
    metaDescription: 'Step-by-step pre-monsoon terrace preparation checklist for Coimbatore & Pollachi homes. Inspect drains, seal cracks & prevent roof leaks before rains begin.',
    excerpt: 'A practical, actionable maintenance checklist for property owners in Coimbatore and Pollachi to winterize and protect terraces before monsoon rains arrive.',
    intent: 'Informational',
    category: 'Terrace & Roof',
    datePublished: '2026-11-19',
    dateModified: '2026-11-19',
    readingMinutes: 7,
    relatedServices: ['terrace-waterproofing', 'crack-filling', 'roof-waterproofing'],
    cta: {
      service: 'terrace-waterproofing',
      heading: 'Get Your Terrace Monsoon-Ready Today',
      text: 'Schedule a timely pre-monsoon terrace inspection with our technicians in Coimbatore and Pollachi to catch minor leaks before heavy showers strike.',
    },
    body: [
      {
        type: 'p',
        text: 'In the Western Tamil Nadu region encompassing Coimbatore, Pollachi, Udumalpet, and Tiruppur, building roofs face two distinct monsoon patterns: the South-West Monsoon (bringing strong winds and rain between June and September) and the intense North-East Monsoon (bringing torrential cloudbursts between October and December).',
      },
      {
        type: 'p',
        text: 'Waiting until water is actively dripping into your living room during a midnight rainstorm is the worst possible time to think about waterproofing. Once concrete is saturated with water, emergency repairs are difficult, expensive, and less effective. Conducting systematic pre-monsoon maintenance ensures your building remains completely dry.',
      },
      {
        type: 'h2',
        text: 'Pre-Monsoon Terrace Inspection Checklist',
      },
      {
        type: 'ol',
        items: [
          '**Clear All Rainwater Drain Mouths:** Autumn leaves, windblown plastic, dust, and dried moss frequently clog terrace rainwater drain pipes. Remove drain grates, scoop out all accumulated sediment, and flush each pipe with a hose to ensure unobstructed water flow.',
          '**Check for Stagnant Water Low Spots:** Pour several buckets of water across the terrace surface or inspect the roof after a light pre-monsoon shower. Note any areas where water pools for more than two hours. These ponding zones are prime candidates for future leakage.',
          '**Trace and Map All Hairline Cracks:** Walk the terrace slab systematically on a bright morning. Look for linear hairline cracks extending across the floor screed or spider-web cracking. Mark these areas with chalk for targeted crack-filling treatment.',
          '**Inspect the 90-Degree Parapet Junctions:** Examine the bottom corners where the terrace floor meets parapet walls. If the mortar joint shows separation or crumbling, it must be chased and filleted with polymer mortar before rains commence.',
          '**Examine Overhead Water Tank Plumbing:** Inspect the base slab underneath your overhead PVC or concrete water tank. Leaking tank overflow pipes or vibrating pump connections frequently create localized saturation that compromises roof waterproofing.',
          '**Check Window Chajjas and Sunshades:** Inspect exterior window sunshades for cracked plaster or missing drip grooves that could cause rainwater to track back into bedroom window frames.',
        ],
      },
      {
        type: 'callout',
        text: 'Review our [terrace waterproofing services](/services/terrace-waterproofing/) to learn how our multi-coat elastomeric systems protect residential roofs against dual-monsoon rain cycles.',
      },
      {
        type: 'h2',
        text: 'Why DIY Cement Pastes Fail',
      },
      {
        type: 'p',
        text: 'Many homeowners attempt quick pre-monsoon fixes by mixing ordinary grey or white cement with water and spreading it over visible terrace cracks. This practice almost always fails within weeks:',
      },
      {
        type: 'ul',
        items: [
          'Pure cement paste has high shrinkage and cracks as it dries in hot weather.',
          'Rigid cement has zero elongation; as soon as the terrace expands in the midday sun, the crack reopens beneath the patch.',
          'Thin cement films do not bond to aged concrete and peel away under foot traffic and rainwater flow.',
        ],
      },
      {
        type: 'p',
        text: 'Always use flexible, polymer-modified elastomeric sealants and crack bridging compounds designed specifically to accommodate cyclic thermal movement.',
      },
    ],
  },
  {
    slug: 'waterproofing-cost-factors-residential',
    title: 'Waterproofing Cost Factors for Residential Properties in Tamil Nadu',
    metaTitle: 'Waterproofing Cost Factors Residential Properties | Guide',
    metaDescription: 'Understand the key factors that determine waterproofing project costs in Coimbatore & Tamil Nadu: surface prep, chemical chemistry, area & access.',
    excerpt: 'A transparent guide explaining what influences the cost of residential waterproofing projects in Tamil Nadu, helping owners evaluate quotes objectively.',
    intent: 'Informational',
    category: 'Planning & Cost',
    datePublished: '2026-11-19',
    dateModified: '2026-11-19',
    readingMinutes: 8,
    relatedServices: ['terrace-waterproofing', 'bathroom-waterproofing', 'pu-injection-grouting'],
    cta: {
      service: 'terrace-waterproofing',
      heading: 'Need an Accurate, Transparent Site Assessment?',
      text: 'Our team provides comprehensive site inspections and detailed technical estimates with zero hidden charges across the Coimbatore region.',
    },
    body: [
      {
        type: 'p',
        text: 'When property owners in Coimbatore, Pollachi, or Tiruppur begin seeking estimates for waterproofing a leaking terrace or bathroom, they frequently encounter widely varying quotes. One contractor may propose a rate that is half of what another specialist suggests, creating confusion about what is genuinely required.',
      },
      {
        type: 'p',
        text: 'Waterproofing is not simply a bucket of liquid paint rolled onto a surface. It is a specialized civil engineering treatment where long-term durability depends heavily on chemistry, substrate preparation, and application rigor. Understanding the key cost drivers helps property owners evaluate estimates objectively.',
      },
      {
        type: 'h2',
        text: '1. Condition of the Existing Substrate and Preparation Required',
      },
      {
        type: 'p',
        text: 'The single most decisive factor affecting project cost and longevity is **surface preparation**. Up to 60% of total labor time in a professional waterproofing project is spent preparing the base before the first drop of waterproof coating is ever applied.',
      },
      {
        type: 'ul',
        items: [
          '**Sound Concrete vs. Hollow Weathering Tiles:** A firm, clean concrete slab requires only high-pressure washing and crack routing. In contrast, an aged roof with hollow, waterlogged weathering tiles may require partial tile chipping, screed repair, and leveling mortar.',
          '**Removal of Failed Previous Coatings:** If a terrace was previously painted with cheap bitumen or flaking latex paint, this old layer must be mechanically ground away down to sound concrete to allow proper chemical bonding.',
        ],
      },
      {
        type: 'h2',
        text: '2. Chemical System and Material Chemistry',
      },
      {
        type: 'p',
        text: 'The chemical formulation selected for your specific leakage profile plays a major role in material expenses. Common categories include:',
      },
      {
        type: 'ul',
        items: [
          '**Standard Polymer-Modified Cementitious Coatings:** Highly cost-effective; ideal for bathroom sunken slabs and interior water tanks.',
          '**High-Elongation Elastomeric Acrylic Membranes:** Premium flexibility and UV resistance; standard choice for exposed residential flat terraces.',
          '**Polyurethane (PU) Liquid Membranes:** Top-tier performance with outstanding mechanical puncture resistance and ponding water durability; higher initial material investment.',
          '**High-Pressure Polyurethane Chemical Injection:** Specialized mechanical equipment and expanding resins used for active basement and subterranean leaks.',
        ],
      },
      {
        type: 'h2',
        text: '3. Total Surface Area and Architectural Complexity',
      },
      {
        type: 'p',
        text: 'While overall square footage directly scales material consumption, architectural complexity also influences labor intensity. A clean, unobstructed 2,000 sq ft warehouse roof is faster to waterproof than a 1,000 sq ft residential terrace crowded with solar water heaters, air-conditioner compressors, parapet projections, and piping penetrations.',
      },
      {
        type: 'h2',
        text: '4. Crack Treatment and Structural Repairs',
      },
      {
        type: 'p',
        text: 'Simply painting over existing slab cracks guarantees failure. Professional contractors route every crack into a V-groove, clean the void, apply specialized primers, and pack the cavity with flexible elastomeric sealants or structural epoxy mortar. If concrete has spalled and exposed rusted rebar, anti-corrosive treatments and polymer repair mortars are essential prerequisites.',
      },
      {
        type: 'callout',
        text: 'Beware of abnormally low quotes that omit crack routing, mechanical cleaning, and corner coving fillets; such shortcuts almost always fail after a single monsoon season.',
      },
      {
        type: 'h2',
        text: 'Evaluating True Value in Waterproofing',
      },
      {
        type: 'p',
        text: 'The most expensive waterproofing is the one that fails after 6 months, forcing you to pay for both interior repainting and a complete redo of the exterior treatment. Investing in systematic surface preparation and certified chemical systems delivers peace of mind and protects your home’s structural value for years to come.',
      },
    ],
  },
];

for (const post of posts) {
  const code = `const post = ${JSON.stringify(post, null, 2)};\nexport default post;\n`;
  const p = path.join(outDir, `${post.slug}.js`);
  await writeFile(p, code, 'utf8');
  console.log('✓ Post created:', post.slug);
}
console.log('All 8 posts created successfully.');
