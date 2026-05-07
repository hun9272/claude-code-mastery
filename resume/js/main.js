// 모바일 메뉴 토글
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('hidden');
});

// 메뉴 링크 클릭 시 메뉴 닫기
const navLinks = navMenu.querySelectorAll('a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.add('hidden');
  });
});

// 스크롤 스파이 - 현재 섹션 네비게이션 하이라이트
const sections = document.querySelectorAll('section[id]');

const observerOptions = {
  threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // 현재 활성 링크 업데이트
      navLinks.forEach(link => {
        link.classList.remove('text-blue-500', 'font-bold');
        if (link.getAttribute('href').slice(1) === entry.target.id) {
          link.classList.add('text-blue-500', 'font-bold');
        }
      });
    }
  });
}, observerOptions);

sections.forEach(section => {
  observer.observe(section);
});
