// موقع عيادة الجهاز الهضمي - JavaScript موحد
document.addEventListener("DOMContentLoaded", function () {
  console.log("🏥 الموقع الطبي جاهز للتشغيل");

  // 1. تعيين السنة الحالية في الفوتر
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  // 2. تهيئة السلايدر البسيط (النسخة الموحدة)
  initSimpleSlider();

  // 3. تهيئة نموذج الحجز
  initBookingForm();

  // 4. تهيئة قائمة الجوال
  initMobileMenu();

  // 5. تهيئة أرقام العد
  initNumberAnimation();

  // 6. تأثير الهيدر عند التمرير
  initHeaderScroll();

  // 7. التمرير السلس للروابط
  initSmoothScroll();
});

// ============================================
// 1. السلايدر البسيط - نسخة موحدة
// ============================================
function initSimpleSlider() {
  const slides = document.querySelectorAll(".slider-slide");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.querySelector(".prev-slide");
  const nextBtn = document.querySelector(".next-slide");
  const currentSlideSpan = document.querySelector(".current-slide");
  const totalSlidesSpan = document.querySelector(".total-slides");

  // تأكد من وجود العناصر
  if (slides.length === 0) {
    console.log("⚠️ لم يتم العثور على شرائح السلايدر");
    return;
  }

  let currentIndex = 0;
  const totalSlides = slides.length;

  console.log(`✅ تم العثور على ${totalSlides} شرائح للسلايدر`);

  // تعيين العدد الكلي للشرائح
  if (totalSlidesSpan) {
    totalSlidesSpan.textContent = totalSlides;
  }

  // وظيفة عرض الشريحة
  function showSlide(index) {
    // التأكد من أن الفهرس ضمن النطاق
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;

    // إخفاء جميع الشرائح
    slides.forEach((slide, i) => {
      slide.classList.remove("active");
      slide.style.display = "none";
    });

    // إظهار الشريحة الحالية
    slides[index].classList.add("active");
    slides[index].style.display = "block";

    // تحديث النقاط
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });

    // تحديث رقم الشريحة الحالية
    if (currentSlideSpan) {
      currentSlideSpan.textContent = index + 1;
    }

    currentIndex = index;
  }

  // الأزرار
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showSlide(currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showSlide(currentIndex + 1);
    });
  }

  // النقاط
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
    });
  });

  // التبديل التلقائي
  let autoSlideInterval = setInterval(() => {
    showSlide(currentIndex + 1);
  }, 5000);

  // إيقاف التبديل عند التمرير فوق السلايدر
  const sliderContainer = document.querySelector(".slider-container");
  if (sliderContainer) {
    sliderContainer.addEventListener("mouseenter", () => {
      clearInterval(autoSlideInterval);
    });

    sliderContainer.addEventListener("mouseleave", () => {
      autoSlideInterval = setInterval(() => {
        showSlide(currentIndex + 1);
      }, 5000);
    });
  }

  // بدء عرض الشريحة الأولى
  showSlide(0);
}

// ============================================
// 2. نموذج الحجز
// ============================================
function initBookingForm() {
  const form = document.getElementById("bookingForm");
  if (!form) return;

  // تعيين الحد الأدنى للتاريخ (غداً)
  const dateInput = document.getElementById("date");
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.min = tomorrow.toISOString().split("T")[0];
    dateInput.value = tomorrow.toISOString().split("T")[0];
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("fullName").value;
    const phone = document.getElementById("phone").value;

    // التحقق من البيانات
    if (!name || !phone) {
      alert("⚠️ الرجاء ملء جميع الحقول المطلوبة");
      return;
    }

    // عرض رسالة النجاح
    showSuccessMessage(name);

    // إعادة تعيين النموذج
    form.reset();

    // تعيين تاريخ الغد مرة أخرى
    if (dateInput) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      dateInput.value = tomorrow.toISOString().split("T")[0];
    }
  });
}

// عرض رسالة النجاح
function showSuccessMessage(name) {
  const modalHTML = `
    <div class="success-modal" id="successModal">
      <div class="modal-content">
        <div class="success-icon">
          <i class="fas fa-check-circle"></i>
        </div>
        <h3>تم تأكيد حجزك بنجاح! 🎉</h3>
        <p>عزيزي/عزيزتي <strong>${name}</strong></p>
        <p>سيتم التواصل معك خلال 30 دقيقة لتأكيد الموعد</p>
        <div class="booking-info">
          <p>رقم الحجز: <span class="booking-number">${Math.floor(
            Math.random() * 9000 + 1000
          )}</span></p>
          <small>يرجى الاحتفاظ بهذا الرقم</small>
        </div>
        <button class="btn btn-primary" id="closeModal">
          حسناً، شكراً
        </button>
      </div>
    </div>
  `;

  // إضافة المودال للصفحة
  document.body.insertAdjacentHTML("beforeend", modalHTML);

  // إغلاق المودال
  const modal = document.getElementById("successModal");
  const closeBtn = document.getElementById("closeModal");

  closeBtn.addEventListener("click", () => {
    modal.remove();
  });

  // إغلاق بالنقر خارج المودال
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });
}

// ============================================
// 3. قائمة الجوال
// ============================================
function initMobileMenu() {
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    menuBtn.classList.toggle("active");
  });

  // إغلاق القائمة عند النقر على رابط
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
      menuBtn.classList.remove("active");
    });
  });

  // إغلاق القائمة عند النقر خارجها
  document.addEventListener("click", (e) => {
    if (
      !navLinks.contains(e.target) &&
      !menuBtn.contains(e.target) &&
      navLinks.classList.contains("show")
    ) {
      navLinks.classList.remove("show");
      menuBtn.classList.remove("active");
    }
  });
}

// ============================================
// 4. أرقام العد المتحركة
// ============================================
function initNumberAnimation() {
  const numbers = document.querySelectorAll("[data-count]");

  numbers.forEach((number) => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = parseInt(number.getAttribute("data-count"));
            animateNumber(number, target);
            observer.unobserve(number);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(number);
  });
}

function animateNumber(element, target) {
  let current = 0;
  const duration = 1500;
  const increment = target / (duration / 16);

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target + "+";
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// ============================================
// 5. تأثير الهيدر عند التمرير
// ============================================
function initHeaderScroll() {
  const header = document.querySelector("header");

  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

// ============================================
// 6. التمرير السلس للروابط
// ============================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#" || href === "") return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });
}

// ============================================
// 7. تأثير زر الواتساب
// ============================================
const whatsappBtn = document.querySelector(".whatsapp-btn");
if (whatsappBtn) {
  whatsappBtn.addEventListener("mouseenter", () => {
    whatsappBtn.style.transform = "scale(1.1)";
  });

  whatsappBtn.addEventListener("mouseleave", () => {
    whatsappBtn.style.transform = "scale(1)";
  });
}
