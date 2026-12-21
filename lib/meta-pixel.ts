/* The Meta pixel for every funnel on the site. Change it here only.

   Replaced on 28 Nov 2026: the two earlier pixels (1388275653443222 and the
   agency's 1110969804946521) were removed and this one put in their place.

   Events the funnels send it:
     Lead                  a lead form is submitted
     CompleteRegistration  a Rs 49 payment is confirmed
     Purchase              (not from the browser) a package sale is marked in
                           TeleCRM - that needs the Conversions API, server side

   Since 21 Dec 2026 every Lead is sent twice and counted once: by the pixel in
   the browser and by the Conversions API from the server (lib/meta-capi.ts),
   both carrying the same event ID from newLeadEventId(). The server copy
   brings the lead's hashed phone and name, which lifts Event Match Quality;
   it also counts leads whose browsers block the pixel. */
export const META_PIXEL_ID = "4423028301243237";

/** A new ID for one lead. The form sends it to its lead route (the server
 *  copy) and to fbq("track", "Lead", {}, { eventID }) (the browser copy). */
export function newLeadEventId(): string {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return `lead.${crypto.randomUUID()}`;
  } catch {
    /* fall through */
  }
  return `lead.${Date.now().toString(36)}.${Math.random().toString(36).slice(2, 12)}`;
}

/** The pixel's init line for a funnel layout's inline script.
 *
 *  With a storageKey, on the funnel's thank-you page (where its Lead fires)
 *  the init also carries the lead's phone and name from what the form saved
 *  in session storage under that key: Meta's "manual advanced matching".
 *  Meta reads these only from the first init on a page, so they go here and
 *  not with the Lead event. Phone with 91, names in lower case; the pixel
 *  hashes them before they leave the browser. Allowed under the pixel's
 *  health "core setup" restriction (its config has disableAM: false).
 *
 *  Kept to plain ES5 and simple patterns: an error here would stop the
 *  pixel from starting at all. */
export function pixelInitJs(storageKey?: string): string {
  if (!storageKey) return `fbq('init', '${META_PIXEL_ID}');`;
  return `var lpAm = {};
try {
  if (/\\/thankyou\\/?$/.test(location.pathname)) {
    var lpS = JSON.parse(sessionStorage.getItem('${storageKey}') || 'null');
    var lpP = lpS ? String(lpS.phone || '').replace(/[^0-9]/g, '') : '';
    if (/^[6-9][0-9]{9}$/.test(lpP)) {
      lpAm.ph = '91' + lpP;
      lpAm.country = 'in';
      var lpN = String(lpS.fullName || lpS.name || '').toLowerCase().replace(/[0-9.,'"()_-]/g, '').replace(/^\\s+|\\s+$/g, '').split(/\\s+/);
      if (lpN[0]) lpAm.fn = lpN[0];
      if (lpN.length > 1) lpAm.ln = lpN[lpN.length - 1];
    }
  }
} catch (e) {}
fbq('init', '${META_PIXEL_ID}', lpAm);`;
}
