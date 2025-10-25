let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const totalSlides = slides.length;
const dotsContainer = document.getElementById('carouselDots');

// Tạo các dấu chấm
for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot';
    if (i === 0) dot.classList.add('active');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
}

function updateCarousel() {
    const container = document.getElementById('carouselContainer');
    container.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

function moveSlide(direction) {
    currentSlide += direction;
    if (currentSlide < 0) currentSlide = totalSlides - 1;
    if (currentSlide >= totalSlides) currentSlide = 0;
    updateCarousel();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

// Tự động chuyển slide
setInterval(() => {
    moveSlide(1);
}, 5000);

// Toggle menu trên điện thoại
function toggleMenu() {
    const nav = document.getElementById('nav');
    nav.classList.toggle('active');
}

// Đóng menu khi click vào liên kết
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        const nav = document.getElementById('nav');
        nav.classList.remove('active');
    });
});
// Lấy phần tử
const openBtn = document.getElementById("openLoginBtn");
const popupLogin = document.getElementById("loginPopup");
const popupForgot = document.getElementById("forgotPopup");
const overlay = document.getElementById("overlay");
const closeLogin = document.getElementById("closePopup");
const closeForgot = document.getElementById("closeForgot");
const forgotLink = document.getElementById("forgotLink");
const backToLogin = document.getElementById("backToLogin");

// Mở đăng nhập
openBtn.addEventListener("click", () => {
  popupLogin.style.display = "block";
  overlay.style.display = "block";
});

// Đóng đăng nhập
closeLogin.addEventListener("click", () => {
  popupLogin.style.display = "none";
  overlay.style.display = "none";
});

// Overlay click ẩn popup
overlay.addEventListener("click", () => {
  popupLogin.style.display = "none";
  popupForgot.style.display = "none";
  overlay.style.display = "none";
});

// Mở popup quên mật khẩu
forgotLink.addEventListener("click", (e) => {
  e.preventDefault();
  popupLogin.style.display = "none";
  popupForgot.style.display = "block";
});

// Đóng popup quên mật khẩu
closeForgot.addEventListener("click", () => {
  popupForgot.style.display = "none";
  overlay.style.display = "none";
});

// Quay lại đăng nhập
backToLogin.addEventListener("click", (e) => {
  e.preventDefault();
  popupForgot.style.display = "none";
  popupLogin.style.display = "block";
});

// Xử lý form đăng nhập
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Đăng nhập thành công! (Demo)");
  const url = `login.html`;
  window.location.href = url;
  popupLogin.style.display = "none";
  overlay.style.display = "none";
});

// Xử lý form quên mật khẩu
document.getElementById("forgotForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Liên kết đặt lại mật khẩu đã được gửi tới email của bạn! (Demo)");
  popupForgot.style.display = "none";
  overlay.style.display = "none";
});