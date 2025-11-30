const container = document.querySelector('.hearts-container');
function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  const size = Math.random()*20 + 20;
  heart.style.width = `${size}px`;
  heart.style.height = `${size}px`;
  heart.style.left = `${Math.random()*100}%`;
  heart.style.animationDuration = `${3 + Math.random()*3}s`;
  container.appendChild(heart);
  setTimeout(()=>heart.remove(), 6000);
}
setInterval(createHeart, 500);
