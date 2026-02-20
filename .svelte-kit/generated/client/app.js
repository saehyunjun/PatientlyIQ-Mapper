export { matchers } from './matchers.js';

export const nodes = [
	() => import('./nodes/0'),
	() => import('./nodes/1'),
	() => import('./nodes/2'),
	() => import('./nodes/3'),
	() => import('./nodes/4'),
	() => import('./nodes/5'),
	() => import('./nodes/6'),
	() => import('./nodes/7'),
	() => import('./nodes/8'),
	() => import('./nodes/9'),
	() => import('./nodes/10'),
	() => import('./nodes/11'),
	() => import('./nodes/12'),
	() => import('./nodes/13'),
	() => import('./nodes/14'),
	() => import('./nodes/15'),
	() => import('./nodes/16'),
	() => import('./nodes/17'),
	() => import('./nodes/18'),
	() => import('./nodes/19'),
	() => import('./nodes/20'),
	() => import('./nodes/21'),
	() => import('./nodes/22'),
	() => import('./nodes/23'),
	() => import('./nodes/24'),
	() => import('./nodes/25'),
	() => import('./nodes/26'),
	() => import('./nodes/27'),
	() => import('./nodes/28'),
	() => import('./nodes/29'),
	() => import('./nodes/30'),
	() => import('./nodes/31'),
	() => import('./nodes/32'),
	() => import('./nodes/33'),
	() => import('./nodes/34'),
	() => import('./nodes/35'),
	() => import('./nodes/36'),
	() => import('./nodes/37'),
	() => import('./nodes/38'),
	() => import('./nodes/39'),
	() => import('./nodes/40'),
	() => import('./nodes/41'),
	() => import('./nodes/42'),
	() => import('./nodes/43'),
	() => import('./nodes/44'),
	() => import('./nodes/45'),
	() => import('./nodes/46'),
	() => import('./nodes/47'),
	() => import('./nodes/48'),
	() => import('./nodes/49'),
	() => import('./nodes/50'),
	() => import('./nodes/51'),
	() => import('./nodes/52'),
	() => import('./nodes/53')
];

export const server_loads = [];

export const dictionary = {
		"/": [8],
		"/alzapoe4": [12],
		"/alzsentiment": [13],
		"/analytics-config": [14],
		"/atlas": [15],
		"/a": [9,[3]],
		"/a/components/[componentID]": [10,[3]],
		"/a/docs/[docsID]": [11,[3]],
		"/bento-grid": [16],
		"/cards": [17],
		"/changelog": [18],
		"/contact": [19],
		"/examples": [20,[4]],
		"/examples/[exampleID]": [21,[4]],
		"/fun": [22],
		"/in": [23,[5]],
		"/in/setup": [25,[5]],
		"/in/[compID]": [24,[5]],
		"/journeymapper-demo": [28],
		"/journeymapper": [27],
		"/journeymap": [26],
		"/kyborajp": [29],
		"/luxe": [30,[6]],
		"/luxe/usage": [32,[6]],
		"/luxe/[componentID]": [31,[6]],
		"/magic": [33,[7]],
		"/magic/[compID]": [34,[7]],
		"/mint": [35],
		"/oval-demo": [36],
		"/oval-test": [37],
		"/patientcard": [38],
		"/patientsentiment": [39],
		"/patientsentiment/serpent": [40],
		"/pompe-sentiment": [41],
		"/prvatlas": [42],
		"/prvconstellation": [43],
		"/prvconstellation/[tab]": [44],
		"/prvrpd": [45],
		"/rpdd-table": [47],
		"/rpdprvdash": [48],
		"/rpdprvdash/[tab]": [49],
		"/rpdvouchers": [50],
		"/rpd": [46],
		"/section-example": [51],
		"/sentimentdash": [52],
		"/wordcloud-demo": [53]
	};

export const hooks = {
	handleError: (({ error }) => { console.error(error) }),
	
	reroute: (() => {}),
	transport: {}
};

export const decoders = Object.fromEntries(Object.entries(hooks.transport).map(([k, v]) => [k, v.decode]));
export const encoders = Object.fromEntries(Object.entries(hooks.transport).map(([k, v]) => [k, v.encode]));

export const hash = false;

export const decode = (type, value) => decoders[type](value);

export { default as root } from '../root.js';