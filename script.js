/* ============================================================
   Okoye John Chukwuemeka — Portfolio Interactions
   Custom cursor, magnetic buttons, tilt cards,
   scroll reveals, navbar state, contact form
   ============================================================ */

(() => {
  "use strict";

  // --- Detect touch (disable custom cursor on mobile) ---
  const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  if (!isTouch) {
    document.body.classList.add("cursor-active");
  }

  // --- Custom Cursor ---
  const cursor = document.getElementById("cursor");
  const follower = document.getElementById("cursor-follower");
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  const moveCursor = (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";
  };

  const animateFollower = () => {
    const dx = mouseX - followerX;
    const dy = mouseY - followerY;
    followerX += dx * 0.15;
    followerY += dy * 0.15;
    follower.style.left = followerX + "px";
    follower.style.top = followerY + "px";
    requestAnimationFrame(animateFollower);
  };

  window.addEventListener("mousemove", moveCursor);
  animateFollower();

  // Hover scale on interactive elements
  const interactive = document.querySelectorAll(
    "a, button, .tilt-card, .nav-link, .service-card, .social-link, .work-link"
  );

  interactive.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.classList.add("hovered");
      follower.classList.add("hovered");
    });
    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("hovered");
      follower.classList.remove("hovered");
    });
  });

  // --- Magnetic Buttons ---
  const magnets = document.querySelectorAll(".btn");

  magnets.forEach((magnet) => {
    magnet.addEventListener("mousemove", (e) => {
      const rect = magnet.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      magnet.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
    });
    magnet.addEventListener("mouseleave", () => {
      magnet.style.transform = "translate(0, 0)";
    });
  });

  // --- Tilt Cards ---
  const tiltCards = document.querySelectorAll("[data-tilt]");

  const handleTilt = (e) => {
    tiltCards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
  };

  const resetTilt = () => {
    tiltCards.forEach((card) => {
      card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
    });
  };

  document.addEventListener("mousemove", handleTilt);
  document.addEventListener("mouseleave", resetTilt);

  // --- Navbar Scroll State ---
  const navbar = document.getElementById("navbar");

  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // --- Mobile Menu ---
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navItems = document.querySelectorAll(".nav-link");

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // --- Scroll Reveal ---
  const revealElements = document.querySelectorAll(".reveal");

  const revealCallback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    threshold: 0.12,
    rootMargin: "0px 0px -60px 0px",
  });

  revealElements.forEach((el) => revealObserver.observe(el));

  // --- Contact Form ---
  const form = document.getElementById("contact-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const project = document.getElementById("project").value;
    const message = document.getElementById("message").value.trim();

    const subject = encodeURIComponent(
      `New Project Inquiry — ${project || "General"} | ${name}`
    );
    const body = encodeURIComponent(
      `From: ${name}\n` +
      `Email: ${email}\n` +
      `Service: ${project}\n` +
      `------------------------------\n` +
      `${message}`
    );

    // Open Gmail compose in a new tab, pre-filled with the inquiry
    const gmailUrl =
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=okoyej010@gmail.com` +
      `&su=${subject}` +
      `&body=${body}`;
    window.open(gmailUrl, "_blank");

    btn.textContent = "Opening Email…";
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
      form.reset();
    }, 1500);
  });
})();
