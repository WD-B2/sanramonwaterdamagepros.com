(function(){
var root=document.documentElement,body=document.body;
var btn=document.querySelector('.hamb'),drawer=document.getElementById('mob-drawer');
function setOpen(o){root.classList.toggle('nav-open',o);body.classList.toggle('nav-open',o);if(btn)btn.setAttribute('aria-expanded',o?'true':'false');if(drawer)drawer.setAttribute('aria-hidden',o?'false':'true');}
if(btn){btn.addEventListener('click',function(){setOpen(true)});}
document.querySelectorAll('[data-close-nav]').forEach(function(e){e.addEventListener('click',function(){setOpen(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false)});
window.addEventListener('resize',function(){if(window.innerWidth>900)setOpen(false)});
document.querySelectorAll('.faq-q').forEach(function(q){
 q.addEventListener('click',function(){
  var item=q.parentNode,a=item.querySelector('.faq-a'),open=item.classList.toggle('open');
  q.setAttribute('aria-expanded',open?'true':'false');
  a.style.maxHeight=open?a.scrollHeight+'px':'0px';
 });
});
})();
