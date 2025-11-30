(() => {
  // عناصر
  const pw     = document.getElementById("password");
  const btn    = document.getElementById("loginBtn");
  const err    = document.getElementById("error");
  const toggle = document.getElementById("togglePassword");

  // الباسورد الصحيح
  const CORRECT = "882008";

  // إظهار/إخفاء الباسورد
  if (toggle && pw) {
    toggle.addEventListener("click", () => {
      const show = pw.type === "password";
      pw.type = show ? "text" : "password";
      toggle.setAttribute("data-state", show ? "visible" : "hidden");
      toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
  }

  // محاولة الدخول
  function tryLogin() {
    const val = (pw?.value || "").trim();
    if (val === CORRECT) {
      if (err) { err.style.color = "green"; err.textContent = "تم الفتح 💗"; }
      sessionStorage.setItem("unlocked", "1");
      setTimeout(() => { window.location.href = "home.html"; }, 300);
    } else {
      if (err) { err.style.color = "#e11d48"; err.textContent = "الباسورد غير صحيح ✖"; }
    }
  }

  // عند الضغط على الزر/Enter
  if (btn) btn.addEventListener("click", tryLogin);
  if (pw)  pw.addEventListener("keydown", (e) => { if (e.key === "Enter") tryLogin(); });

  // أنيميشن الميموريز (يشتغل بس لو الصفحة فيها عناصر ميموري)
  const cards = document.querySelectorAll(".memory-item");
  if (cards.length) {
    document.body.classList.add("has-anim");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in-view"); });
    }, { threshold: .15 });
    cards.forEach(el => io.observe(el));

    const videos = document.querySelectorAll(".mem-video");
    const vio = new IntersectionObserver((entries) => {
      entries.forEach((e) => { const v = e.target; if (!e.isIntersecting) v.pause(); });
    }, { threshold: .6 });
    videos.forEach(v => vio.observe(v));
  }
})();
