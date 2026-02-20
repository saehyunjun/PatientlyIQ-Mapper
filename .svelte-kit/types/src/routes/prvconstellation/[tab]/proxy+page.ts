// @ts-nocheck
import { error, redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load = ({ params, url }: Parameters<PageLoad>[0]) => {
    const validTabs = ['overview', 'sponsor', 'therapeutic-area', 'transactions'];
    const { tab } = params;
    
    if (!validTabs.includes(tab)) {
        // Redirect to the overview page if an invalid tab is provided
        throw redirect(307, '/prvconstellation/overview');
    }
    
    // Add navigation timestamp to help with cache busting
    const timestamp = Date.now();
    
    return {
        tab,
        timestamp,
        url: url.pathname
    };
}; 