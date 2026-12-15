/* =====================================================
   ملف الحركة (script.js)
   فيه حاجتين بس: فتح الموقع من الشاشة الأولى، وفتح/قفل الأقسام.
   ===================================================== */

/* 1) لما الزائر يدوس "Explore our website" */
function showMain() {
  document.body.classList.add('show-main');
  window.scrollTo(0, 0);
}

/* 2) لما الزائر يدوس على زر قسم (Automation / Electronics / Videos)
      button = الزر اللي اتداس عليه
      وبيفتح الـ panel اللي تحته مباشرة */
function togglePanel(button) {
  const panel = button.nextElementSibling;       // العنصر اللي بعد الزر
  const wasOpen = panel.classList.contains('open');

  // اقفل كل الأقسام الأول
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('open'));
  document.querySelectorAll('.btn').forEach(b => b.classList.remove('open'));

  // لو القسم كان مقفول، افتحه
  if (!wasOpen) {
    panel.classList.add('open');
    button.classList.add('open');
  }
}

/* 3) تشغيل فيديو واحد بس في نفس الوقت */
document.querySelectorAll('video').forEach(video => {
  video.addEventListener('play', () => {
    document.querySelectorAll('video').forEach(other => {
      if (other !== video) other.pause();
    });
  });
});
