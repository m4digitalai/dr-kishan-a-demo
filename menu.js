
(function(){
 var b=document.querySelector('.burger'),n=document.querySelector('nav.main');
 if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);});}
 document.querySelectorAll('.exp button').forEach(function(btn){
   btn.addEventListener('click',function(){var p=btn.parentElement,o=p.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.querySelector('span').textContent=o?'−':'+';});
 });
 var card=document.querySelector('[data-tilt]');
 if(card&&matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   card.addEventListener('mousemove',function(e){var r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform='perspective(900px) rotateY('+(x*14)+'deg) rotateX('+(-y*14)+'deg) translateY(-6px)';});
   card.addEventListener('mouseleave',function(){card.style.transform='';});
 }
 if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
   document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
 }else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});}
})();
