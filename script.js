// --------------------- Mobile menu toggle ---------------------
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    mobileMenu.classList.toggle('hidden');
});

// --------------------- Close mobile menu when clicking on links ---------------------
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', function() {
        mobileMenu.classList.add('hidden');
    });
});

// --------------------- Smooth Scroll Navbar ---------------------
document.querySelectorAll('nav a, #mobile-menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href').substring(1);
        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;

        const navbarHeight = document.querySelector('header').offsetHeight;
        const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY;

        window.scrollTo({
            top: targetPosition - navbarHeight - 10,
            behavior: 'smooth'
        });

        if (this.closest('#mobile-menu')) {
            mobileMenu.classList.add('hidden');
        }
    });
});

// --------------------- Toggle Search Input ---------------------
const searchBtn = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");

searchBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    searchInput.classList.toggle("active");

    if (searchInput.classList.contains("active")) {
        searchInput.style.width = "200px";
        searchInput.style.opacity = "1";
        searchInput.focus();
    } else {
        searchInput.style.width = "0px";
        searchInput.style.opacity = "0";
    }
});

// --------------------- Klik di luar untuk menutup menu atau search ---------------------
document.addEventListener('click', function(e) {
    if (!mobileMenu.classList.contains('hidden') && !mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        mobileMenu.classList.add('hidden');
    }

    if (searchInput.classList.contains('active') && !searchInput.contains(e.target) && !searchBtn.contains(e.target)) {
        searchInput.classList.remove('active');
        searchInput.style.width = "0px";
        searchInput.style.opacity = "0";
    }
});

// --------------------- Simpan state awal produk ---------------------
const produkList = document.querySelectorAll(".product-card");
const initialState = [];
produkList.forEach(card => {
    initialState.push({
        element: card,
        hidden: card.classList.contains("hidden-product")
    });
});

// --------------------- Tombol "Lihat Semua Produk" ---------------------
const showAllBtn = document.getElementById("show-all-products");
let isAllShown = false;

function toggleAllProducts() {
    const hiddenProducts = document.querySelectorAll(".hidden-product");

    hiddenProducts.forEach(item => {
        if (isAllShown) {
            item.style.display = "none";
            item.classList.remove("show");
        } else {
            item.style.display = "block";
            item.classList.add("show");
        }
    });

    isAllShown = !isAllShown;

    showAllBtn.textContent = isAllShown
        ? "Sembunyikan Produk"
        : "Lihat Semua Produk";
}

showAllBtn.addEventListener("click", toggleAllProducts);

// --------------------- Filter Produk Saat Ketik ---------------------
searchInput.addEventListener("keyup", function () {
    const keyword = this.value.toLowerCase().trim();
    const notFoundMsgId = "not-found-msg";
    let notFoundMsg = document.getElementById(notFoundMsgId);

    // bikin elemen pesan kalau belum ada
    if (!notFoundMsg) {
        notFoundMsg = document.createElement("p");
        notFoundMsg.id = notFoundMsgId;
        notFoundMsg.textContent = "Produk tidak ditemukan — coba kata kunci lain.";
        notFoundMsg.style.textAlign = "center";
        notFoundMsg.style.color = "#666";
        notFoundMsg.style.marginTop = "1rem";
        notFoundMsg.style.display = "none";
        document.querySelector("#products .container").appendChild(notFoundMsg);
    }

    if (keyword === "") {
        initialState.forEach(item => {
            if (item.hidden && !isAllShown) {
                item.element.style.display = "none";
            } else {
                item.element.style.display = "block";
            }
        });
        showAllBtn.style.display = "inline-block";
        notFoundMsg.style.display = "none";
        return;
    }

    let found = false;
    initialState.forEach(item => {
        const card = item.element;
        const title = card.querySelector("h3").innerText.toLowerCase();
        const desc = card.querySelector("p")?.innerText.toLowerCase() || "";
        const alt = card.querySelector("img").alt.toLowerCase();

        if (title.includes(keyword) || desc.includes(keyword) || alt.includes(keyword)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }
    });

    showAllBtn.style.display = "none";
    // scroll otomatis ke bagian produk
const productsSection = document.getElementById("products");
const navbarHeight = document.querySelector("header").offsetHeight;

if (productsSection) {
  const sectionTop = productsSection.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({
    top: sectionTop - navbarHeight - 10,
    behavior: "smooth"
  });
}

    notFoundMsg.style.display = found ? "none" : "block";
});

// --------------------- Scroll ke Produk Saat Enter ---------------------
searchInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        e.preventDefault();
        const keyword = this.value.toLowerCase();
        const navbarHeight = document.querySelector("header").offsetHeight;

        for (let card of produkList) {
            const title = card.querySelector("h3").innerText.toLowerCase();
            const descEl = card.querySelector("p");
            const desc = descEl ? descEl.innerText.toLowerCase() : "";

            if (title.includes(keyword) || desc.includes(keyword)) {
                const cardPosition = card.getBoundingClientRect().top + window.scrollY;
                window.scrollTo({
                    top: cardPosition - navbarHeight - 10,
                    behavior: "smooth"
                });
                break;
            }
        }
    }
});

// ===== Scroll Animation JS =====
const scrollElements = document.querySelectorAll(".animate-on-scroll");

const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend;
};

const displayScrollElement = (element) => element.classList.add("animate");
const hideScrollElement = (element) => element.classList.remove("animate");

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el, 0.50)) displayScrollElement(el);
        else hideScrollElement(el);
    });
};

window.addEventListener("scroll", handleScrollAnimation);
handleScrollAnimation();

// --------------------- Formspree Submit + Reset ---------------------
const form = document.querySelector('form');
const toast = document.getElementById('toast');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = new FormData(form);

    fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
    }).then(response => {
        if (response.ok) {
            toast.style.opacity = 1;
            setTimeout(() => toast.style.opacity = 0, 3000);
            form.reset();
        } else {
            alert('Terjadi kesalahan. Coba lagi.');
        }
    }).catch(error => {
        alert('Terjadi kesalahan. Coba lagi.');
        console.error(error);
    });
});

// ALBUM
// ===== Carousel looping manual =====
const albumContainer = document.querySelector("#album .album-images");
const images = albumContainer.querySelectorAll("img");

// Duplikat gambar awal ke akhir untuk smooth loop
images.forEach(img => {
  const clone = img.cloneNode(true);
  albumContainer.appendChild(clone);
});

let isDragging = false;
let startX, scrollStart;

albumContainer.addEventListener("mousedown", (e) => {
  isDragging = true;
  startX = e.pageX - albumContainer.offsetLeft;
  scrollStart = albumContainer.scrollLeft;
  albumContainer.classList.add("dragging");
});

albumContainer.addEventListener("mouseleave", () => isDragging = false);
albumContainer.addEventListener("mouseup", () => isDragging = false);

albumContainer.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  e.preventDefault();
  const x = e.pageX - albumContainer.offsetLeft;
  const walk = (startX - x); // arah geser
  albumContainer.scrollLeft = scrollStart + walk;
});

// Loop halus: saat scroll sampai clone pertama/terakhir
albumContainer.addEventListener("scroll", () => {
  const maxScroll = albumContainer.scrollWidth - albumContainer.clientWidth;
  if (albumContainer.scrollLeft >= maxScroll - 1) {
    // scroll ke posisi awal (gambar asli)
    albumContainer.scrollLeft = 0;
  }
});

document.addEventListener('DOMContentLoaded', () => {
  /* ----------------
     Helper: safe slider
     ---------------- */
  function initSlider(options) {
    const {
      rootSelector,      // '#gallery' or '#album'
      slideSelector = '.slide',
      slidesContainerSelector = '.gallery-slides', // or '.album-slides'
      dotContainerSelector = '.gallery-dots',
      prevBtnSelector = '.prev',
      nextBtnSelector = '.next',
      interval = 4000
    } = options;

    const root = document.querySelector(rootSelector);
    if (!root) return; // kalau section nggak ada, skip

    const container = root.querySelector(slidesContainerSelector) || root.querySelector('.album-slides') || root.querySelector('.gallery-slides');
    const slides = container ? Array.from(container.querySelectorAll(slideSelector)) : [];
    if (!container || slides.length === 0) return;

    const dotsContainer = root.querySelector(dotContainerSelector);
    const dots = dotsContainer ? Array.from(dotsContainer.querySelectorAll('span')) : [];
    const prevBtn = root.querySelector(prevBtnSelector);
    const nextBtn = root.querySelector(nextBtnSelector);

    let idx = 0;
    let timer = null;

    function go(i) {
      idx = (i + slides.length) % slides.length;
      container.style.transform = `translateX(-${idx * 100}%)`;
      // update dots
      if (dots.length) {
        dots.forEach((d, j) => d.classList.toggle('active', j === idx));
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { go(idx - 1); resetTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { go(idx + 1); resetTimer(); });

    if (dots.length) {
      dots.forEach((d, i) => d.addEventListener('click', () => { go(i); resetTimer(); }));
    }

    function startTimer() {
      stopTimer();
      timer = setInterval(() => go(idx + 1), interval);
    }
    function stopTimer() {
      if (timer) { clearInterval(timer); timer = null; }
    }
    function resetTimer() { startTimer(); }

    // init
    container.style.transition = container.style.transition || 'transform 0.6s ease';
    go(0);
    startTimer();

    // pause on hover (optional)
    root.addEventListener('mouseenter', stopTimer);
    root.addEventListener('mouseleave', startTimer);
  }

  /* ===== init gallery (16:9) ===== */
  initSlider({
    rootSelector: '#gallery',
    slidesContainerSelector: '.gallery-slides',
    dotContainerSelector: '.gallery-dots',
    prevBtnSelector: '.prev',
    nextBtnSelector: '.next',
    interval: 4000
  });

  /* ===== init album (4:6) ===== */
  initSlider({
    rootSelector: '#album',
    slidesContainerSelector: '.album-slides',
    dotContainerSelector: '.album-dots',
    prevBtnSelector: '.prev',
    nextBtnSelector: '.next',
    interval: 6000
  });

  /* ===== init album-2 (4:6) ===== */
  initSlider({
    rootSelector: '#album-2',
    slidesContainerSelector: '.album-slides',
    dotContainerSelector: '.album-dots',
    prevBtnSelector: '.prev',
    nextBtnSelector: '.next',
    interval: 6000
  });

  // Tambahkan ini di bawah inisialisasi album
initSlider({
  rootSelector: '#gallery-video',
  slidesContainerSelector: '.gallery-slides',
  dotContainerSelector: '.gallery-dots',
  prevBtnSelector: '.prev',
  nextBtnSelector: '.next',
  interval: 10000 // ganti sesuai kecepatan ganti video
});

});
