// Client-side lead source detection (SEO / Ads / Social / Referral / Direct).
export function detectLeadSource(): string {
  const params = new URLSearchParams(window.location.search);
  const utm = (params.get('utm_source') || '').toLowerCase();
  const ref = document.referrer.toLowerCase();
  if (params.get('gclid') || utm.includes('ads') || utm.includes('cpc')) return 'Google Ads';
  if (/google\.|bing\.|yahoo\./.test(ref) || utm === 'seo' || utm === 'organic') return 'Organic SEO';
  if (/facebook\.|instagram\.|linkedin\./.test(ref) || utm.includes('social')) return 'Social Media';
  if (utm.includes('referral') || (ref && !ref.includes(window.location.hostname))) return 'Referral';
  return 'Direct';
}
