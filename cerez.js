(function(){
var ID='G-MR0WM1WR3Y',K='akd_cerez';
function oku(){try{return localStorage.getItem(K)}catch(e){return null}}
function yaz(v){try{localStorage.setItem(K,v)}catch(e){}}
function yukle(){
 if(window.__gaYuklendi)return;window.__gaYuklendi=true;
 var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
 window.dataLayer=window.dataLayer||[];if(!window.gtag){window.gtag=function(){dataLayer.push(arguments)}}
 gtag('js',new Date());gtag('config',ID,{anonymize_ip:true});
}
function bant(){
 var d=document.createElement('div');d.id='cerez-bant';
 d.setAttribute('style','position:fixed;left:10px;right:10px;bottom:84px;z-index:60;background:#14161c;color:#e5e7eb;border:1px solid #d4af37;border-radius:14px;padding:14px 16px;font:14px/1.5 system-ui,Arial,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.6);max-width:620px;margin:0 auto');
 d.innerHTML='Siteyi geliştirmek için anonim istatistik çerezi (Google Analytics) kullanmak istiyoruz. Onay vermezseniz çalışmaz. Ayrıntı: <a href="/gizlilik-ve-kvkk.html" style="color:#f4d36b">Gizlilik ve KVKK</a>'
 +'<div style="display:flex;gap:10px;margin-top:10px"><button id="c-kabul" style="flex:1;padding:11px;border:0;border-radius:10px;font-weight:800;background:#d4af37;color:#111;cursor:pointer">Kabul Et</button><button id="c-red" style="flex:1;padding:11px;border:1px solid #555;border-radius:10px;font-weight:700;background:transparent;color:#e5e7eb;cursor:pointer">Reddet</button></div>';
 document.body.appendChild(d);
 document.getElementById('c-kabul').onclick=function(){yaz('1');d.remove();yukle()};
 document.getElementById('c-red').onclick=function(){yaz('0');d.remove()};
}
window.cerezAyar=function(){try{localStorage.removeItem(K)}catch(e){};var o=document.getElementById('cerez-bant');if(o)o.remove();bant()};
function basla(){var v=oku();if(v==='1')yukle();else if(v!=='0')bant()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',basla);else basla();
})();
