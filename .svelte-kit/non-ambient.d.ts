
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	export interface AppTypes {
		RouteId(): "/" | "/PLHD" | "/alzapoe4" | "/alzsentiment" | "/analytics-config" | "/api" | "/api/contact" | "/api/journeymapper" | "/api/journeymapper/study-metadata" | "/api/journeymapper/study-metadata/[studyId]" | "/api/journeymapper/visit-schedule" | "/api/journeymapper/visit-schedule/[studyId]" | "/atlas" | "/a" | "/a/components" | "/a/components/[componentID]" | "/a/docs" | "/a/docs/[docsID]" | "/bento-grid" | "/cards" | "/changelog" | "/components" | "/contact" | "/data" | "/examples" | "/examples/[exampleID]" | "/fun" | "/fun/svgs" | "/in" | "/in/setup" | "/in/[compID]" | "/journeymapper-demo" | "/journeymapper" | "/journeymap" | "/kyborajp" | "/luxe" | "/luxe/usage" | "/luxe/[componentID]" | "/magic" | "/magic/[compID]" | "/mint" | "/oval-demo" | "/oval-test" | "/patientcard" | "/patientsentiment" | "/patientsentiment/serpent" | "/pompe-sentiment" | "/prvatlas" | "/prvconstellation" | "/prvconstellation/[tab]" | "/prvrpd" | "/prvrpd/rareprv" | "/rpdd-table" | "/rpdprvdash" | "/rpdprvdash/[tab]" | "/rpdvouchers" | "/rpd" | "/section-example" | "/sentimentdash" | "/tabs" | "/wordcloud-demo" | "/wordcloud";
		RouteParams(): {
			"/api/journeymapper/study-metadata/[studyId]": { studyId: string };
			"/api/journeymapper/visit-schedule/[studyId]": { studyId: string };
			"/a/components/[componentID]": { componentID: string };
			"/a/docs/[docsID]": { docsID: string };
			"/examples/[exampleID]": { exampleID: string };
			"/in/[compID]": { compID: string };
			"/luxe/[componentID]": { componentID: string };
			"/magic/[compID]": { compID: string };
			"/prvconstellation/[tab]": { tab: string };
			"/rpdprvdash/[tab]": { tab: string }
		};
		LayoutParams(): {
			"/": { studyId?: string; componentID?: string; docsID?: string; exampleID?: string; compID?: string; tab?: string };
			"/PLHD": Record<string, never>;
			"/alzapoe4": Record<string, never>;
			"/alzsentiment": Record<string, never>;
			"/analytics-config": Record<string, never>;
			"/api": { studyId?: string };
			"/api/contact": Record<string, never>;
			"/api/journeymapper": { studyId?: string };
			"/api/journeymapper/study-metadata": { studyId?: string };
			"/api/journeymapper/study-metadata/[studyId]": { studyId: string };
			"/api/journeymapper/visit-schedule": { studyId?: string };
			"/api/journeymapper/visit-schedule/[studyId]": { studyId: string };
			"/atlas": Record<string, never>;
			"/a": { studyId?: string; componentID?: string; docsID?: string };
			"/a/components": { componentID?: string };
			"/a/components/[componentID]": { componentID: string };
			"/a/docs": { docsID?: string };
			"/a/docs/[docsID]": { docsID: string };
			"/bento-grid": Record<string, never>;
			"/cards": Record<string, never>;
			"/changelog": Record<string, never>;
			"/components": Record<string, never>;
			"/contact": Record<string, never>;
			"/data": Record<string, never>;
			"/examples": { exampleID?: string };
			"/examples/[exampleID]": { exampleID: string };
			"/fun": Record<string, never>;
			"/fun/svgs": Record<string, never>;
			"/in": { compID?: string };
			"/in/setup": Record<string, never>;
			"/in/[compID]": { compID: string };
			"/journeymapper-demo": Record<string, never>;
			"/journeymapper": Record<string, never>;
			"/journeymap": Record<string, never>;
			"/kyborajp": Record<string, never>;
			"/luxe": { componentID?: string };
			"/luxe/usage": Record<string, never>;
			"/luxe/[componentID]": { componentID: string };
			"/magic": { compID?: string };
			"/magic/[compID]": { compID: string };
			"/mint": Record<string, never>;
			"/oval-demo": Record<string, never>;
			"/oval-test": Record<string, never>;
			"/patientcard": Record<string, never>;
			"/patientsentiment": Record<string, never>;
			"/patientsentiment/serpent": Record<string, never>;
			"/pompe-sentiment": Record<string, never>;
			"/prvatlas": Record<string, never>;
			"/prvconstellation": { tab?: string };
			"/prvconstellation/[tab]": { tab: string };
			"/prvrpd": Record<string, never>;
			"/prvrpd/rareprv": Record<string, never>;
			"/rpdd-table": Record<string, never>;
			"/rpdprvdash": { tab?: string };
			"/rpdprvdash/[tab]": { tab: string };
			"/rpdvouchers": Record<string, never>;
			"/rpd": { tab?: string };
			"/section-example": Record<string, never>;
			"/sentimentdash": Record<string, never>;
			"/tabs": Record<string, never>;
			"/wordcloud-demo": Record<string, never>;
			"/wordcloud": Record<string, never>
		};
		Pathname(): "/" | "/PLHD" | "/PLHD/" | "/alzapoe4" | "/alzapoe4/" | "/alzsentiment" | "/alzsentiment/" | "/analytics-config" | "/analytics-config/" | "/api" | "/api/" | "/api/contact" | "/api/contact/" | "/api/journeymapper" | "/api/journeymapper/" | "/api/journeymapper/study-metadata" | "/api/journeymapper/study-metadata/" | `/api/journeymapper/study-metadata/${string}` & {} | `/api/journeymapper/study-metadata/${string}/` & {} | "/api/journeymapper/visit-schedule" | "/api/journeymapper/visit-schedule/" | `/api/journeymapper/visit-schedule/${string}` & {} | `/api/journeymapper/visit-schedule/${string}/` & {} | "/atlas" | "/atlas/" | "/a" | "/a/" | "/a/components" | "/a/components/" | `/a/components/${string}` & {} | `/a/components/${string}/` & {} | "/a/docs" | "/a/docs/" | `/a/docs/${string}` & {} | `/a/docs/${string}/` & {} | "/bento-grid" | "/bento-grid/" | "/cards" | "/cards/" | "/changelog" | "/changelog/" | "/components" | "/components/" | "/contact" | "/contact/" | "/data" | "/data/" | "/examples" | "/examples/" | `/examples/${string}` & {} | `/examples/${string}/` & {} | "/fun" | "/fun/" | "/fun/svgs" | "/fun/svgs/" | "/in" | "/in/" | "/in/setup" | "/in/setup/" | `/in/${string}` & {} | `/in/${string}/` & {} | "/journeymapper-demo" | "/journeymapper-demo/" | "/journeymapper" | "/journeymapper/" | "/journeymap" | "/journeymap/" | "/kyborajp" | "/kyborajp/" | "/luxe" | "/luxe/" | "/luxe/usage" | "/luxe/usage/" | `/luxe/${string}` & {} | `/luxe/${string}/` & {} | "/magic" | "/magic/" | `/magic/${string}` & {} | `/magic/${string}/` & {} | "/mint" | "/mint/" | "/oval-demo" | "/oval-demo/" | "/oval-test" | "/oval-test/" | "/patientcard" | "/patientcard/" | "/patientsentiment" | "/patientsentiment/" | "/patientsentiment/serpent" | "/patientsentiment/serpent/" | "/pompe-sentiment" | "/pompe-sentiment/" | "/prvatlas" | "/prvatlas/" | "/prvconstellation" | "/prvconstellation/" | `/prvconstellation/${string}` & {} | `/prvconstellation/${string}/` & {} | "/prvrpd" | "/prvrpd/" | "/prvrpd/rareprv" | "/prvrpd/rareprv/" | "/rpdd-table" | "/rpdd-table/" | "/rpdprvdash" | "/rpdprvdash/" | `/rpdprvdash/${string}` & {} | `/rpdprvdash/${string}/` & {} | "/rpdvouchers" | "/rpdvouchers/" | "/rpd" | "/rpd/" | "/section-example" | "/section-example/" | "/sentimentdash" | "/sentimentdash/" | "/tabs" | "/tabs/" | "/wordcloud-demo" | "/wordcloud-demo/" | "/wordcloud" | "/wordcloud/";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/.DS_Store" | "/PIQBurdenAssessmentDemo.mp4" | "/PIQDemoHero1080p.mp4" | "/PIQJourneyScheduleDemo.mp4" | "/PIQJourneySummaryDemo.mp4" | "/PatientlyProfile.png" | "/PatientlyProfile300.png" | "/Petals/0Petal.svg" | "/Petals/10Petal.svg" | "/Petals/10PetalNew.svg" | "/Petals/11Petal.svg" | "/Petals/11PetalNew.svg" | "/Petals/12Petal.svg" | "/Petals/12PetalNew.svg" | "/Petals/1Petal.svg" | "/Petals/1PetalNew.svg" | "/Petals/2Petal.svg" | "/Petals/2PetalNew.svg" | "/Petals/3Petal.svg" | "/Petals/3PetalNew.svg" | "/Petals/4Petal.svg" | "/Petals/4PetalNew.svg" | "/Petals/5Petal.svg" | "/Petals/5PetalNew.svg" | "/Petals/6Petal.svg" | "/Petals/6PetalNew.svg" | "/Petals/7Petal.svg" | "/Petals/7PetalNew.svg" | "/Petals/8Petal.svg" | "/Petals/8PetalNew.svg" | "/Petals/9Petal.svg" | "/Petals/9PetalNew.svg" | "/Petals/CircleFlower.svg" | "/Petals/PetalAndStem.svg" | "/Petals/SinglePetal 2.svg" | "/Petals/SinglePetal.svg" | "/Petals/TA1Petal.svg" | "/assets/RURALMOTHER.svg" | "/assets/Reports.png" | "/assets/TEENPATIENT.svg" | "/data/journeymap/emma_michael_visit_data.json" | "/data/journeymap/persona_burden_with_dropout.json" | "/data/journeymap/personas_with_quotes.json" | "/data/patient_caregiver_sentiment.json" | "/data/pompe-patient-quotes.json" | "/data/pompe-patient-sentiment-summary.json" | "/data/pompe-top-sentiment-drivers.json" | "/data/rare-obesity-phrases.json" | "/favicon.png" | "/profileimage.png" | "/profiles/.DS_Store" | "/profiles/DionFamily.jpg" | "/profiles/JP.svg" | "/profiles/StuartSiedmanChiesi.jpg" | "/profiles/davidR.jpg" | "/profiles/emmal.jpg" | "/profiles/maggieP.jpg" | "/profiles/michaelr.jpg" | "/profiles/nancyA.jpg" | "/profiles/patriciaK.jpg" | "/profiles/sarahm.jpg" | "/profiles/timothyK.jpg" | "/research/California Walks Website & Branding Refresh   Draft Scope of Work.md" | "/research/California Walks Website & Branding Refresh   Draft Scope of Work.pdf" | "/research/SareptaCaseStudy.md" | "/research/prv-research-main.html" | "/rpd-constellation-preview.png" | "/rpd-program-preview.png" | string & {};
	}
}