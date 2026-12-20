/* Imágenes de proyectos: clic para ampliar */
(function(){
  var b=[].slice.call(document.querySelectorAll('.pics .zoom')),d=document.querySelector('.lb');
  var view=d.querySelector('.lb-view'),big=view.querySelector('img'),set=[],k=0,x0=null,y0=0,swiped=false;
  function fit(){
    if(!d.open)return;var i=set[k].querySelector('img'),w=i.getAttribute('width'),h=i.getAttribute('height'),p=innerWidth>820?80:0;
    var s=Math.min((view.clientWidth-p)/w,view.clientHeight/h,1.25);big.style.width=w*s+'px';big.style.height=h*s+'px';
  }
  function show(n){
    k=(n+set.length)%set.length;var i=set[k].querySelector('img');big.src=i.src;big.alt=i.alt;
    d.querySelector('.lb-n').textContent=(k+1)+' / '+set.length;d.querySelector('h2').textContent=i.alt;
    d.querySelector('.lb-nav').style.visibility=set.length>1?'':'hidden';fit();
  }
  b.forEach(function(z){z.addEventListener('click',function(){
    set=[].slice.call(z.parentNode.children).filter(function(c){return c.classList.contains('zoom');}); /* solo las del mismo proyecto */
    d.showModal();document.documentElement.classList.add('lb-open');show(set.indexOf(z));});});
  d.querySelector('.lb-x').addEventListener('click',function(){d.close();});
  d.querySelector('.lb-p').addEventListener('click',function(){show(k-1);});
  d.querySelector('.lb-s').addEventListener('click',function(){show(k+1);});
  d.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(k+1);else if(e.key==='ArrowLeft')show(k-1);});
  d.addEventListener('close',function(){document.documentElement.classList.remove('lb-open');set[k].focus();});
  view.addEventListener('touchstart',function(e){swiped=false;x0=e.touches.length===1?e.touches[0].clientX:null;y0=e.touches[0].clientY;},{passive:true});
  view.addEventListener('touchend',function(e){if(x0===null)return;var t=e.changedTouches[0],x=t.clientX-x0;
    if(Math.abs(x)>50&&Math.abs(x)>Math.abs(t.clientY-y0)){swiped=true;show(k+(x<0?1:-1));}x0=null;},{passive:true});
  view.addEventListener('click',function(e){if(e.target===view&&!swiped)d.close();});
  window.addEventListener('resize',fit);

  /* Manual de identidad: flechas para cambiar de página */
  [].slice.call(document.querySelectorAll('.book')).forEach(function(bk){
    var s=bk.querySelector('.slides'),n=s.children.length,p=bk.querySelector('.book-p'),q=bk.querySelector('.book-s'),c=bk.querySelector('.book-n'),at=0;
    function mark(i){at=i;c.textContent=(i+1)+' / '+n;p.disabled=i===0;q.disabled=i===n-1;}
    function go(i){i=Math.max(0,Math.min(n-1,i));mark(i);
      s.scrollTo({left:i*s.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});}
    var t;s.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(function(){mark(Math.round(s.scrollLeft/s.clientWidth));},120);},{passive:true});
    p.addEventListener('click',function(){go(at-1);});q.addEventListener('click',function(){go(at+1);});
    bk.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(at+1);}else if(e.key==='ArrowLeft'){e.preventDefault();go(at-1);}});
    window.addEventListener('resize',function(){s.scrollLeft=at*s.clientWidth;});
  });
})();
