/* Loads Meta Pixel and (once a real ID is set) GA4, using the IDs in /assets/analytics-config.js. */
(function () {
  var cfg = window.SITE_ANALYTICS || {};

  // Meta Pixel base code
  var pixel = String(cfg.META_PIXEL_ID || "");
  if (/^\d+$/.test(pixel)) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq("init", pixel);
    fbq("track", "PageView");
  }

  // GA4: only when GA_MEASUREMENT_ID looks like a real G-XXXXXXXX id. While it is the placeholder, gtag.js never loads
  // and window.gtag stays undefined, so the event calls in site.js no-op.
  var ga = String(cfg.GA_MEASUREMENT_ID || "");
  if (/^G-[A-Z0-9]{4,}$/.test(ga)) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ga);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", ga);
  }
})();
