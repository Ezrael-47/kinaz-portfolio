
(() => {
  "use strict";

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  const $$ = (selector, root = document) =>
    [...root.querySelectorAll(selector)];

  const header = $("#siteHeader");
  const progress = $("#scrollProgress");
  const backTop = $("#backTop");
  const menuToggle = $("#menuToggle");
  const nav = $("#mainNav");

  // Scroll effects
  const onScroll = () => {
    const y = window.scrollY;
    const max =
      document.documentElement.scrollHeight - window.innerHeight;

    header.classList.toggle("scrolled", y > 24);
    backTop.classList.toggle("show", y > 520);

    progress.style.width =
      `${max > 0 ? (y / max) * 100 : 0}%`;
  };

  window.addEventListener("scroll", onScroll, {
    passive: true
  });

  onScroll();

  // Mobile navigation
  menuToggle.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(opened)
    );

    menuToggle.setAttribute(
      "aria-label",
      opened ? "بستن منو" : "باز کردن منو"
    );
  });

  $$(".main-nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Back to top
  backTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // Scroll reveal
  const revealItems = $$(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.13 }
    );

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item =>
      item.classList.add("visible")
    );
  }

  // Code playground samples
  const samples = {
    python: `<span class="code-comment"># A little bit of logic</span>
<span class="code-keyword">class</span> <span class="code-class">Project</span>:
    <span class="code-keyword">def</span> <span class="code-function">__init__</span>(self, name):
        self.name = name
        self.status = <span class="code-string">"in progress"</span>

    <span class="code-keyword">def</span> <span class="code-function">build</span>(self):
        <span class="code-keyword">return</span> <span class="code-string">"Keep learning. Keep building."</span>`,

    sql: `<span class="code-comment">-- A simple project database</span>
<span class="code-keyword">CREATE TABLE</span> projects (
    id <span class="code-keyword">INTEGER PRIMARY KEY</span>,
    name <span class="code-keyword">VARCHAR</span>(120),
    category <span class="code-keyword">VARCHAR</span>(80),
    active <span class="code-keyword">BOOLEAN</span>
);

<span class="code-keyword">SELECT</span> name, category
<span class="code-keyword">FROM</span> projects
<span class="code-keyword">WHERE</span> active = <span class="code-string">TRUE</span>;`,

    js: `<span class="code-comment">// Small interactive component</span>
<span class="code-keyword">const</span> portfolio = {
    name: <span class="code-string">"Kinaz Koohi"</span>,
    field: <span class="code-string">"Software Engineering"</span>,
    projects: [
        <span class="code-string">"Mashahir Gold 9"</span>,
        <span class="code-string">"LAMZI 1"</span>
    ]
};

<span class="code-keyword">function</span> <span class="code-function">showPortfolio</span>() {
    <span class="code-keyword">return</span> portfolio;
}`
  };

  const editor = $("#editorCode");

  $$(".editor-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      $$(".editor-tab").forEach(item =>
        item.classList.remove("active")
      );

      tab.classList.add("active");

      const selected = tab.dataset.code;

      if (editor && samples[selected]) {
        editor.innerHTML = samples[selected];
      }
    });
  });

  // Hero 3D pointer movement
  const art = $(".hero-art");

  if (
    art &&
    window.matchMedia("(pointer:fine)").matches &&
    !window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    const card = $(".core-card", art);

    art.addEventListener("pointermove", event => {
      const rect = art.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) / rect.width - 0.5;

      const y =
        (event.clientY - rect.top) / rect.height - 0.5;

      card.style.transform = `
        rotateY(${-13 + x * 12}deg)
        rotateX(${7 - y * 10}deg)
        rotateZ(${-5 + x * 3}deg)
      `;
    });

    art.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  }

  // Close mobile menu with Escape
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

})();
