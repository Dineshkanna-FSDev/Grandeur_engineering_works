export const SITE = {
	name: 'Grandeur Engineering Works',
	shortName: 'GRANDEUR',
	tagline: 'From Metal to Possibilities',
	subtitle: 'Precision Engineering & Custom Industrial Packaging Solutions in Coimbatore',
	phoneDisplay: '+91 76048 19458',
	phoneHref: 'tel:+917604819458',
	whatsappNumber: '917604819458',
	whatsappUrl:
		'https://wa.me/917604819458?text=Hello%20Grandeur%20Engineering%20Works%2C%20I%20would%20like%20to%20discuss%20a%20custom%20engineering%20or%20industrial%20packaging%20requirement.',
	email: 'info@grandeurengineeringworks.co.in',
	address: 'Coimbatore, Tamil Nadu, India',
	hours: 'Mon – Sat: 8:00 AM – 6:00 PM',
	region: 'Serving Domestic & Export Supply Chains',
} as const;

export const NAV_LINKS = [
	{ label: 'Capabilities', href: '#capabilities' },
	{ label: 'EV Crating', href: '#ev-crating' },
	{ label: 'Portfolio', href: '#portfolio' },
	{ label: 'Process', href: '#process' },
	{ label: 'Industries', href: '#industries' },
	{ label: 'RFQ', href: '#rfq' },
] as const;

export const TICKER_ITEMS = [
	'MACHINING',
	'MANUFACTURING',
	'FABRICATION',
	'PACKING SOLUTIONS',
] as const;

export const TRUST_METRICS = [
	{
		tag: 'Process',
		value: '12-Step',
		label: 'Controlled manufacturing & verification flow',
	},
	{
		tag: 'Sectors',
		value: '6+',
		label: 'Industrial sectors served across India',
	},
	{
		tag: 'Quality',
		value: '100%',
		label: 'Critical dimension inspection on machined parts',
	},
	{
		tag: 'Logistics',
		value: 'Export',
		label: 'Ready for domestic & worldwide shipments',
	},
] as const;

export const CAPABILITIES = [
	{
		id: 'packaging',
		code: '01',
		title: 'Industrial Packaging',
		tagline: 'Protection Engineered Around the Product',
		description:
			'Custom-built plywood boxes, heavy-duty wooden crates, four-way pallets, and engineered skids sized precisely to your product geometry, load distribution, and transit route.',
		highlights: [
			'Plywood boxes & export crates',
			'Wooden pallets, skids & runners',
			'Internal blocking & protective bracing',
			'Forklift & crane handling access',
		],
		metric: 'Domestic & Export Ready',
	},
	{
		id: 'components',
		code: '02',
		title: 'Engineering Components',
		tagline: 'From Drawing to Verified Part',
		description:
			'CNC machining support covering turning, milling, drilling, and sub-assembly manufacturing built directly from customer drawings, CAD models, or reference samples.',
		highlights: [
			'CNC turning, milling & drilling',
			'Drawing / sample reverse review',
			'Prototype to repeat batch runs',
			'Dimensional & surface verification',
		],
		metric: 'Drawing-to-Part Execution',
	},
	{
		id: 'custom',
		code: '03',
		title: 'Custom Engineering',
		tagline: 'Requirement-Driven Industrial Solutions',
		description:
			'Application-specific steel fabrication, fixtures, structural assemblies, and integrated pack-and-build support tailored around operational requirements and schedules.',
		highlights: [
			'Precision fabrication & weldments',
			'Mechanical sub-assemblies & brackets',
			'Material & process planning',
			'Integrated packaging & dispatch',
		],
		metric: 'Single-Partner Flexibility',
	},
] as const;

export const EV_CRATING_STEPS = [
	{
		step: '01',
		title: 'EV / Cargo Inspection',
		detail: 'Visual check and cleaning before packing.',
	},
	{
		step: '02',
		title: 'Positioning & Wheel Locking',
		detail: 'Secured on a wooden base with wheel chocks and straps.',
	},
	{
		step: '03',
		title: 'Protective Wrapping',
		detail: 'Foam, bubble wrap, and edge guards against scratches.',
	},
	{
		step: '04',
		title: 'Wooden Crate Enclosure',
		detail: 'High-strength side panels, top cover, and ventilation (as required).',
	},
	{
		step: '05',
		title: 'Labeling & Safe Dispatch',
		detail: 'Handling marks, orientation icons, and ready for transport.',
	},
] as const;

export const PORTFOLIO_ITEMS = [
	{
		code: '01',
		title: 'Plywood Boxes & Crates',
		description:
			'Custom-built fully enclosed plywood boxes and reinforced crates engineered for machinery, electrical assemblies, and sensitive industrial equipment.',
		specs: ['Custom wall thickness & batten layout', 'ISPM-aligned export construction options', 'Bolted or nailed panel configurations'],
	},
	{
		code: '02',
		title: 'Wooden Pallets & Skids',
		description:
			'Standard or bespoke load-bearing pallets and heavy-duty skids designed around forklift entry, racking needs, and safe container loading.',
		specs: ['Two-way & four-way forklift entry', 'Engineered deck spacing for load weight', 'Heavy machinery skid bases'],
	},
	{
		code: '03',
		title: 'Wooden Blocks & Supports',
		description:
			'Precision-cut cradles, chocks, separators, and internal structural members built to stabilize irregular, cylindrical, or fragile cargo.',
		specs: ['Contoured saddles & wheel chocks', 'Load-distributing cross bearers', 'Anti-shift internal dunnage'],
	},
] as const;

export const SPEC_CHECKLIST = [
	{
		label: 'Overall dimensions & gross weight',
		detail: 'L × W × H envelope, center of gravity, and component mass.',
	},
	{
		label: 'Product fragility & protection needs',
		detail: 'Finished surfaces, moisture sensitivity, cushioning, and internal bracing.',
	},
	{
		label: 'Forklift & handling requirements',
		detail: 'Pallet jack clearance, lifting points, crane slings, or container loading.',
	},
	{
		label: 'Quantity & delivery schedule',
		detail: 'One-off project, prototype lot, batch order, or recurring annual volume.',
	},
	{
		label: 'Domestic or export application',
		detail: 'Road freight vs. sea/air export compliance, labeling, and stacking rules.',
	},
] as const;

export const OPERATING_STAGES = [
	{
		code: '01',
		title: 'Understand',
		description: 'Review drawing, sample, dimensions, load conditions, and application goals.',
	},
	{
		code: '02',
		title: 'Engineer',
		description: 'Define material grade, structural design, tolerances, and build sequence.',
	},
	{
		code: '03',
		title: 'Build',
		description: 'Execute machining, fabrication, carpentry, and coordinated assembly.',
	},
	{
		code: '04',
		title: 'Verify',
		description: 'Run visual, workmanship, and dimensional checks against agreed specs.',
	},
	{
		code: '05',
		title: 'Deliver',
		description: 'Complete protective packing, labeling, documentation, and on-time dispatch.',
	},
] as const;

export const QUALITY_GATES = [
	{
		code: 'QG-01',
		title: 'Input Control',
		description: 'Confirm latest drawing revision, reference sample, dimensions, and raw material specs before work begins.',
	},
	{
		code: 'QG-02',
		title: 'Process Control',
		description: 'Follow agreed manufacturing, machining, joinery, and structural assembly routes at every station.',
	},
	{
		code: 'QG-03',
		title: 'Inspection',
		description: 'Verify critical dimensions, alignment, workmanship, fasteners, and surface finish prior to closure.',
	},
	{
		code: 'QG-04',
		title: 'Final Release',
		description: 'Sign off packing protection, clear stencil identification, handling marks, and dispatch readiness.',
	},
] as const;

export const INDUSTRIES = [
	{
		code: '01',
		name: 'Automotive',
		description: 'EV & OEM components, transit crating, protective dunnage, and production-support assemblies.',
		icon: 'automotive',
	},
	{
		code: '02',
		name: 'Wind Energy',
		description: 'Heavy-component protection, contoured supports, skids, and engineered export packaging.',
		icon: 'wind',
	},
	{
		code: '03',
		name: 'Power & Generators',
		description: 'Load-rated wooden enclosures, base skids, and precision handling for power equipment.',
		icon: 'power',
	},
	{
		code: '04',
		name: 'Railways',
		description: 'Machined engineering components, brackets, custom crates, and sub-assembly support.',
		icon: 'railways',
	},
	{
		code: '05',
		name: 'Machining',
		description: 'Precision-oriented turned and milled parts, fixtures, and batch manufacturing support.',
		icon: 'machining',
	},
	{
		code: '06',
		name: 'General Engineering',
		description: 'Versatile custom fabrication, packing boxes, pallets, and project-based solutions.',
		icon: 'engineering',
	},
] as const;

export const WHY_PILLARS = [
	{
		title: 'Customized',
		detail: 'Built around your actual product geometry, weight, and application — never a generic off-the-shelf box.',
	},
	{
		title: 'Practical',
		detail: 'Engineered with forklift handling, manufacturability, floor space, and transit durability in mind.',
	},
	{
		title: 'Responsive',
		detail: 'Direct communication with clear technical understanding so RFQs move smoothly from inquiry to delivery.',
	},
	{
		title: 'Flexible',
		detail: 'Equipped to support one-off prototypes, custom project builds, and recurring batch production schedules.',
	},
] as const;
