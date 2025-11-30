(function(){
  const items = Array.from(document.querySelectorAll('.memory-media'));
  if(!items.length) return;

  const body = document.body;
  const lb   = document.getElementById('lightbox');
  const stage= lb.querySelector('.lb-stage');
  const btnClose = lb.querySelector('.lb-close');
  const btnPrev  = lb.querySelector('.lb-prev');
  const btnNext  = lb.querySelector('.lb-next');

  let idx = 0;
  let touchStartX = null;

  // افتح
  function open(i){
    idx = i;
    render();
    lb.classList.remove('hidden');
    lb.setAttribute('aria-hidden','false');
    body.classList.add('noscroll');
  }

  // اقفل
  function close(){
    // أوقف أي فيديو شغال
    const v = stage.querySelector('video');
    if (v) { try{ v.pause(); }catch(e){} }
    lb.classList.add('hidden');
    lb.setAttribute('aria-hidden','true');
    body.classList.remove('noscroll');
    stage.innerHTML = '';
  }

  // التالي/السابق
  function next(){ idx = (idx + 1) % items.length; render(true); }
  function prev(){ idx = (idx - 1 + items.length) % items.length; render(true); }

  // ارسم العنصر الحالي
  function render(keepPlayback=false){
    stage.innerHTML = '';
    const el = items[idx];

    if(el.tagName === 'VIDEO'){
      const v = document.createElement('video');
      v.controls = true;
      v.playsInline = true;
      v.preload = 'metadata';
      v.innerHTML = el.innerHTML; // ينقل <source>
      v.className = '';
      stage.appendChild(v);
      // اختياري: لو عايز يبدأ صامت
      // v.muted = true; v.play().catch(()=>{});
    }else{
      const img = document.createElement('img');
      img.src = el.currentSrc || el.src;
      img.alt = el.alt || '';
      stage.appendChild(img);
    }
  }

  // ربط الأحداث
  items.forEach((media, i)=>{
    media.style.cursor = 'zoom-in';
    media.addEventListener('click', ()=>open(i));
  });

  btnClose.addEventListener('click', close);
  btnNext.addEventListener('click', next);
  btnPrev.addEventListener('click', prev);

  // كيبورد
  window.addEventListener('keydown', (e)=>{
    if(lb.classList.contains('hidden')) return;
    if(e.key === 'Escape') close();
    if(e.key === 'ArrowRight') next();
    if(e.key === 'ArrowLeft') prev();
  });

  // كليك على الخلفية يقفل
  lb.addEventListener('click', (e)=>{
    if(e.target === lb) close();
  });

  // سوايب موبايل
  lb.addEventListener('touchstart', (e)=>{
    touchStartX = e.changedTouches[0].clientX;
  }, {passive:true});

  lb.addEventListener('touchend', (e)=>{
    if(touchStartX == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if(Math.abs(dx) > 45){
      dx < 0 ? next() : prev();
    }
    touchStartX = null;
  }, {passive:true});
})();
