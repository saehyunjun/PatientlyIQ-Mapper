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
	() => import('./nodes/45')
];

export const server_loads = [];

export const dictionary = {
		"/": [6],
		"/alzapoe4": [10],
		"/alzsentiment": [11],
		"/analytics-config": [12],
		"/atlas": [13],
		"/a": [7,[3]],
		"/a/components/[componentID]": [8,[3]],
		"/a/docs/[docsID]": [9,[3]],
		"/bento-grid": [14],
		"/cards": [15],
		"/changelog": [16],
		"/contact": [17],
		"/in": [18,[4]],
		"/in/setup": [20,[4]],
		"/in/[compID]": [19,[4]],
		"/journeymapper-demo": [23],
		"/journeymapper": [22],
		"/journeymap": [21],
		"/luxe": [24,[5]],
		"/luxe/usage": [26,[5]],
		"/luxe/[componentID]": [25,[5]],
		"/mint": [27],
		"/oval-demo": [28],
		"/oval-test": [29],
		"/patientcard": [30],
		"/patientsentiment": [31],
		"/patientsentiment/serpent": [32],
		"/pompe-sentiment": [33],
		"/prvatlas": [34],
		"/prvconstellation": [35],
		"/prvconstellation/[tab]": [36],
		"/prvrpd": [37],
		"/rpdd-table": [39],
		"/rpdprvdash": [40],
		"/rpdprvdash/[tab]": [41],
		"/rpdvouchers": [42],
		"/rpd": [38],
		"/section-example": [43],
		"/sentimentdash": [44],
		"/wordcloud-demo": [45]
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