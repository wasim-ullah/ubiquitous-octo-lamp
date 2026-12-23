/* TikTok pixel (BAI Pixel, Business Center: BuyAnyInsurance). Page views on load;
   SubmitForm when a quote form succeeds (our pages push "generate_lead" to dataLayer);
   Contact on WhatsApp taps. */
!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
  ttq.load("D6JU7DJC77U3LLVVQB10");ttq.page();
}(window,document,"ttq");
(function(){
  var dl=window.dataLayer=window.dataLayer||[],orig=dl.push.bind(dl);
  dl.push=function(){for(var i=0;i<arguments.length;i++){var e=arguments[i];
    try{if(e&&e.event==="generate_lead"){window.ttq.track("SubmitForm",{content_type:"product",content_id:e.lead_type||"car_insurance",content_name:e.form||""})}
        else if(e&&e.event==="whatsapp_click"){window.ttq.track("Contact",{content_name:e.form||""})}}catch(x){}}
    return orig.apply(null,arguments)};
})();
