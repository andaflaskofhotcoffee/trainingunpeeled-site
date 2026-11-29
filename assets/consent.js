/* © 2026 Nicholas Kennard. All rights reserved. This tool is the exclusive intellectual property of Nicholas Kennard. Unauthorised use, reproduction, or distribution of this tool, in whole or in part, is strictly prohibited without the express written consent of Nicholas Kennard. */
/* Loads Google Tag Manager only after the visitor accepts analytics cookies (UK GDPR / PECR). */
(function(){
  var GTM_ID='GTM-TBLKD2BN', KEY='tu-consent';
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function loadGTM(){
    if(window.__tuGTM)return;window.__tuGTM=true;
    window.dataLayer=window.dataLayer||[];
    window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+GTM_ID;
    document.head.appendChild(s);
  }
  function banner(){
    if(document.getElementById('tu-cookie'))return;
    var d=document.createElement('div');d.id='tu-cookie';d.setAttribute('role','dialog');d.setAttribute('aria-label','Cookie choice');
    d.innerHTML='<p>Can I use analytics cookies to see how people use this site? They help me make it more useful. Nothing is used for advertising. <a href="'+(window.TU_ROOT||'')+'privacy/">Privacy notice</a></p><div><button type="button" data-c="reject">No thanks</button><button type="button" data-c="accept" class="yes">Accept</button></div>';
    d.addEventListener('click',function(e){var c=e.target.getAttribute('data-c');if(!c)return;set(c==='accept'?'granted':'denied');if(c==='accept')loadGTM();d.remove();});
    document.body.appendChild(d);
  }
  window.tuCookieSettings=function(){try{localStorage.removeItem(KEY)}catch(e){}banner();};
  var c=get();
  if(c==='granted')loadGTM();
  else if(c!=='denied'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',banner);else banner();}
})();
