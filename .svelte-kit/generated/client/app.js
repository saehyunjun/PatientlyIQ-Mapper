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
	() => import('./nodes/49')
];

export const server_loads = [];

export const dictionary = {
		"/": [7],
		"/alzapoe4": [11],
		"/alzsentiment": [12],
		"/analytics-config": [13],
		"/atlas": [14],
		"/a": [8,[3]],
		"/a/components/[componentID]": [9,[3]],
		"/a/docs/[docsID]": [10,[3]],
		"/bento-grid": [15],
		"/cards": [16],
		"/changelog": [17],
		"/contact": [18],
		"/examples": [19,[4]],
		"/examples/[exampleID]": [20,[4]],
		"/fun": [21],
		"/in": [22,[5]],
		"/in/setup": [24,[5]],
		"/in/[compID]": [23,[5]],
		"/journeymapper-demo": [27],
		"/journeymapper": [26],
		"/journeymap": [25],
		"/luxe": [28,[6]],
		"/luxe/usage": [30,[6]],
		"/luxe/[componentID]": [29,[6]],
		"/mint": [31],
		"/oval-demo": [32],
		"/oval-test": [33],
		"/patientcard": [34],
		"/patientsentiment": [35],
		"/patientsentiment/serpent": [36],
		"/pompe-sentiment": [37],
		"/prvatlas": [38],
		"/prvconstellation": [39],
		"/prvconstellation/[tab]": [40],
		"/prvrpd": [41],
		"/rpdd-table": [43],
		"/rpdprvdash": [44],
		"/rpdprvdash/[tab]": [45],
		"/rpdvouchers": [46],
		"/rpd": [42],
		"/section-example": [47],
		"/sentimentdash": [48],
		"/wordcloud-demo": [49]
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