// فعّل وضع الأنيميشن بس لو الجافاسكربت محمّل
document.body.classList.add('has-anim');

// ظهور البطاقات تدريجيًا
const cards = document.querySelectorAll('.memory-item');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('in-view'); }
  });
},{ threshold:.15 });

cards.forEach(el=>io.observe(el));
