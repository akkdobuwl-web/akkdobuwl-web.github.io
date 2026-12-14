// เมนูมือถือ: เปิดปิดเมนูและประกาศสถานะสำหรับโปรแกรมอ่านหน้าจอ
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

document.body.classList.add("menu-ready");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
});

// ปิดเมนูเมื่อเลือกหัวข้อบนมือถือ
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  });
});

// ปุ่มเปลี่ยนโหมดแสง
const rgbButton = document.querySelector(".rgb-toggle");
const rgbLabel = document.querySelector(".rgb-label");

rgbButton.addEventListener("click", () => {
  const isOn = rgbButton.getAttribute("aria-pressed") === "true";
  document.body.classList.toggle("rgb-mode", !isOn);
  rgbButton.setAttribute("aria-pressed", String(!isOn));
  rgbLabel.textContent = isOn ? "เปิดไฟ RGB" : "ปิดไฟ RGB";
});

// ค่อย ๆ แสดงการ์ดเมื่อเลื่อนมาถึง
const revealCards = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  document.body.classList.add("js-enabled");
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealCards.forEach((card) => observer.observe(card));
} else {
  // เบราว์เซอร์รุ่นเก่าแสดงการ์ดทั้งหมดตามปกติ
  revealCards.forEach((card) => card.classList.add("is-visible"));
}
