/* Shared by the three games. Opened by show.html inside an iframe with ?show=1, a game
   hands control back to the slides instead of going to the map: the end button, the
   ← 地圖 link and Esc all post {baymax:'done'} to the parent page. */
(function(){
  var on=/[?&]show(=|&|$)/.test(location.search)&&window.parent!==window;
  var done=function(){window.parent.postMessage({baymax:'done'},'*')};
  window.bmLeave=function(url){if(on)done();else location.href=url};
  if(!on)return;
  document.documentElement.classList.add('bm-show');
  addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="index.html"]');if(a){e.preventDefault();e.stopPropagation();done()}},true);
  addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();done()}},true);
  var swap=function(n){if(n.nodeType===3){var t=n.nodeValue,u=t.replace('回地圖','回簡報').replace('← 地圖','← 簡報');if(u!==t)n.nodeValue=u}else if(n.childNodes)for(var i=0;i<n.childNodes.length;i++)swap(n.childNodes[i])};
  var mo=new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')swap(m.target);else m.addedNodes.forEach(swap)})});
  var start=function(){swap(document.body);mo.observe(document.body,{subtree:true,childList:true,characterData:true})};
  if(document.body)start();else addEventListener('DOMContentLoaded',start);
})();
