const navLinks = document.querySelector("#navLinks");
const mobileMenuBtn = document.querySelector("#mobileMenuBtn");
const loginModal = document.querySelector("#loginModal");
const chatFab = document.querySelector("#chatFab");
const chatWindow = document.querySelector("#chatWindow");
const closeChat = document.querySelector("#closeChat");
const chatMessages = document.querySelector("#chatMessages");
const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const slides = [...document.querySelectorAll("[data-slide]")];
const slideDots = [...document.querySelectorAll("[data-slide-to]")];
const serviceTabs = [...document.querySelectorAll("[data-service-tab]")];
const servicePanels = [...document.querySelectorAll("[data-service-panel]")];

let currentSlide = 0;

const answers = [
  {
    keys: ["เวลา", "เปิด", "ทำการ"],
    text: "เวลาทำการตัวอย่าง: วันจันทร์-ศุกร์ 08.00-16.00 น. เวอร์ชันจริงควรดึงวันหยุดราชการจาก Backend และแสดงสถานะเปิด-ปิดแบบ real time",
  },
  {
    keys: ["จองคิว", "คิว", "ทะเบียน"],
    text: "ระบบจองคิวควรเลือกฝ่ายบริการ วันที่ เวลา แนบเอกสาร และยืนยันตัวตนผ่าน Google, LINE, Facebook, ThaiD หรือ SSO ตามนโยบายจริง",
  },
  {
    keys: ["ร้องเรียน", "ติดตาม"],
    text: "ระบบร้องเรียนควรมีเลขติดตาม สถานะผู้รับผิดชอบ SLA ไทม์ไลน์การดำเนินงาน และ audit log เพื่อความโปร่งใส",
  },
  {
    keys: ["ทุจริต", "โปร่งใส", "ita", "gift"],
    text: "ศูนย์ความโปร่งใสสามารถรวม No Gift Policy, ITA, ช่องทางร้องเรียนทุจริต, รายงานผล และข้อมูลเปิดภาครัฐไว้ในโมดูลเดียว",
  },
  {
    keys: ["ภาษี", "ที่ดิน", "รายได้"],
    text: "โมดูลภาษีสามารถรองรับการค้นหาแปลงที่ดิน ยอดชำระ ดาวน์โหลดเอกสาร และแจ้งเตือนกำหนดชำระผ่านช่องทางที่ประชาชนเลือก",
  },
  {
    keys: ["backend", "api", "ระบบ", "ฐานข้อมูล"],
    text: "โครงสำหรับ Backend ไว้แล้ว: Auth Provider, Citizen API, CMS, Secure Storage, AI Gateway, Monitoring และ Audit Log",
  },
  {
    keys: ["ปลอดภัย", "security", "password", "login"],
    text: "ฝั่ง Frontend เตรียม UX สำหรับ role-based access, consent, session timeout, validation และ social login ส่วนความปลอดภัยจริงควรบังคับที่ Backend ร่วมกับ CSP/CSRF/token policy",
  },
];
// Block text //
function setSlide(index) {
  currentSlide = index;
  slides.forEach((slide, slideIndex) => slide.classList.toggle("active", slideIndex === index));
  slideDots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === index));
}

function nextSlide() {
  setSlide((currentSlide + 1) % slides.length);
}

function toggleMobileMenu() {
  navLinks.classList.toggle("open");
}

function openLogin() {
  loginModal.classList.add("open");
  loginModal.setAttribute("aria-hidden", "false");
}

function closeLogin() {
  loginModal.classList.remove("open");
  loginModal.setAttribute("aria-hidden", "true");
}

function openChat() {
  chatWindow.classList.add("open");
  chatWindow.setAttribute("aria-hidden", "false");
  chatInput.focus();
}

function closeChatWindow() {
  chatWindow.classList.remove("open");
  chatWindow.setAttribute("aria-hidden", "true");
}

function addMessage(text, type = "bot") {
  const bubble = document.createElement("div");
  bubble.className = `message ${type}`;
  bubble.textContent = text;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
// process //
function getBotAnswer(question) {
  const normalized = question.toLowerCase();
  const match = answers.find((item) => item.keys.some((key) => normalized.includes(key.toLowerCase())));
  return match
    ? match.text
    : "รับคำถามไว้แล้วครับ ในระบบจริงจะส่งคำถามไปยัง AI Gateway พร้อมค้นฐานความรู้ของสำนักงานเขต และสามารถเปิด ticket ส่งต่อเจ้าหน้าที่ได้";
}

function askChatbot(question) {
  if (!question.trim()) return;
  openChat();
  addMessage(question, "user");
  window.setTimeout(() => addMessage(getBotAnswer(question)), 380);
}

mobileMenuBtn.addEventListener("click", toggleMobileMenu);

slideDots.forEach((dot) => {
  dot.addEventListener("click", () => setSlide(Number(dot.dataset.slideTo)));
});

window.setInterval(nextSlide, 6500);

serviceTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    serviceTabs.forEach((item) => item.classList.toggle("active", item === tab));
    servicePanels.forEach((panel) => panel.classList.toggle("active", panel.dataset.servicePanel === tab.dataset.serviceTab));
  });
});

document.querySelectorAll("[data-open-login]").forEach((button) => {
  button.addEventListener("click", openLogin);
});

document.querySelectorAll("[data-close-login]").forEach((button) => {
  button.addEventListener("click", closeLogin);
});
// ส่่วนจัดการน้า event และระบบจัดการทำการเชื่อม Event ตามเทศกาล //
loginModal.addEventListener("click", (event) => {
  if (event.target === loginModal) closeLogin();
});

document.querySelectorAll("[data-open-chat]").forEach((button) => {
  button.addEventListener("click", openChat);
});

chatFab.addEventListener("click", () => {
  if (chatWindow.classList.contains("open")) {
    closeChatWindow();
  } else {
    openChat();
  }
});

closeChat.addEventListener("click", closeChatWindow);

document.querySelectorAll("[data-chat-prompt]").forEach((button) => {
  button.addEventListener("click", () => askChatbot(button.dataset.chatPrompt));
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = chatInput.value;
  chatInput.value = "";
  askChatbot(question);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLogin();
    closeChatWindow();
  }
});
