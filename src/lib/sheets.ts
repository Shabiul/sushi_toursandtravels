// Pushes a lead to the Google Sheet via the Apps Script web app (SHEETS_WEBHOOK_URL).
// Server-side so the /exec URL stays private. Never throws: a Sheets outage must not lose the booking.
export interface SheetLead {
  name: string; email: string; phone: string; destination: string;
  startDate: string; endDate: string; groupSize: string | number; budget: string;
  notes: string; leadSource: string; landingPage: string;
}

export async function pushLeadToSheet(lead: SheetLead): Promise<boolean> {
  const base = process.env.SHEETS_WEBHOOK_URL;
  if (!base) { console.warn('[Sheets] SHEETS_WEBHOOK_URL not set; lead not sent to Google Sheet.'); return false; }
  const url = base.includes('site=') ? base : `${base}${base.includes('?') ? '&' : '?'}site=sushi`;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // text/plain avoids a CORS preflight on Apps Script
      body: JSON.stringify(lead),
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error('[Sheets] webhook responded', res.status);
    return res.ok;
  } catch (err) {
    console.error('[Sheets] webhook failed:', err);
    return false;
  }
}
