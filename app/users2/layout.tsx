import type { Metadata } from "next";
import Script from "next/script";
import { META_PIXEL_ID, pixelInitJs } from "@/lib/meta-pixel";
import "./users2.css";

/* Google tags - scoped to the /users funnel only, not the main site.
   gtag/js is loaded once with the Ads ID, then each product is configured
   separately; loading it twice would double-count.
   GTM is a separate container. If GA4 or Ads tags are also configured
   inside GTM-P2Q8FQJ3, remove them from here or events will fire twice. */
const GOOGLE_ADS_ID = "AW-18352829434";
const GA4_ID = "G-LEFM5XNNP5";
const GTM_ID = "GTM-P2Q8FQJ3";

/* Second GTM container, added 28 Nov 2026. Two containers on one page is
   supported: both read the same dataLayer. Anything configured in BOTH
   (a Meta pixel, the Ads or GA4 tags above) will fire twice, so keep each
   tag in only one place. */
const GTM_ID_2 = "GTM-WNSMH6DN";

/* OpenAI ads pixel. The loader below defines a queue stub so the measure
   calls in page.tsx work before the SDK has finished downloading.
   debug:true logs to the console - marketing asked for it while they verify
   events are arriving. Remove it once they confirm. */
const OAI_PIXEL_ID = "ExeXJ9TEEr7Gci9U65VWhm";

/* Meta Pixel. Replaced on 28 Nov 2026: the two earlier pixels
   (1388275653443222 and the agency's 1110969804946521) were removed and this
   one put in their place. Scoped to /users2, which serves
   enquire.leanprotocol.in (forms.leanprotocol.in has its own copy at
   /users), and on /users2/privacy and /users2/terms.

   The track calls in page.tsx are unscoped, so they go to whichever pixels
   are initialised here - no change needed there.

   The id itself lives in lib/meta-pixel.ts, shared by every funnel. */

export const metadata: Metadata = {
  title: "Get Your Personalised Plan | Lean Protocol",
  description:
    "Answer six quick questions and a Lean Protocol expert will call you with a personalised, doctor-guided weight-management plan.",
  robots: { index: false, follow: false },
};

export default function Users2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="users2-page">
      {/* Google Tag Manager */}
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>

      {/* GTM noscript fallback */}
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>

      {/* Second Google Tag Manager container */}
      <Script id="gtm-2" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID_2}');`}
      </Script>
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID_2}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>

      {/* Google Ads + GA4 on a single gtag library */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-tags" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GOOGLE_ADS_ID}');
          gtag('config', '${GA4_ID}');
        `}
      </Script>

      {/* OpenAI ads pixel */}
      <Script id="oaiq" strategy="afterInteractive">
        {`!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f)}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");oaiq("init",{pixelId:"${OAI_PIXEL_ID}",debug:true});`}
      </Script>

      {/* Meta Pixel */}
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
${pixelInitJs("lp_thanks")}
fbq('track', 'PageView');`}
      </Script>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>

      {children}
    </div>
  );
}