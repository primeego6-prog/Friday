(function(){var C=window.Capacitor;if(!C||!C.isNativePlatform||!C.isNativePlatform())return;
var orig=HTMLAnchorElement.prototype.click;
HTMLAnchorElement.prototype.click=function(){
 var a=this;if(!(a.download&&a.href&&a.href.indexOf("blob:")===0))return orig.call(a);
 var FS=C.Plugins&&C.Plugins.Filesystem,SH=C.Plugins&&C.Plugins.Share,st=document.getElementById("st");
 if(!FS||!SH)return orig.call(a);
 st&&(st.textContent="Préparation de "+a.download+"…");
 fetch(a.href).then(function(r){return r.blob()}).then(function(b){return new Promise(function(ok,ko){var f=new FileReader();f.onload=function(){ok(String(f.result).split(",")[1])};f.onerror=ko;f.readAsDataURL(b)})})
 .then(function(d){return FS.writeFile({path:a.download,data:d,directory:"CACHE"})})
 .then(function(r){st&&(st.textContent="");return SH.share({title:a.download,url:r.uri,dialogTitle:"Enregistrer ou partager"})})
 .catch(function(e){st&&(st.textContent="Enregistrement impossible : "+(e&&e.message||e))});
};})();
