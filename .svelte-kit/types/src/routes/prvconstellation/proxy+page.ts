// @ts-nocheck
// src/routes/rpdprvdash/+page.ts
import { redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load = () => {
    // Redirect to the overview tab by default
    throw redirect(307, '/prvconstellation/overview');
};
;null as any as PageLoad;