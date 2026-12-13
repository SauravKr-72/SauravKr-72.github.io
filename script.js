// ==========================================================================
// Saurav Kumar — Portfolio Interactive Behavior
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const navbar = document.getElementById("navbar");
  const themeToggle = document.getElementById("themeToggle");
  const sunIcon = document.getElementById("themeIconSun");
  const moonIcon = document.getElementById("themeIconMoon");
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  const navLinkItems = document.querySelectorAll(".nav-link");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const copyButtons = document.querySelectorAll(".copy-btn");
  const contactForm = document.getElementById("contactForm");
  const toast = document.getElementById("toast");
  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // ------------------------------------------------------------------------
  // 1. Theme Persistence (Dark / Light)
  // ------------------------------------------------------------------------
  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    if (sunIcon && moonIcon) {
      const isLight = theme === "light";
      sunIcon.style.display = isLight ? "none" : "block";
      moonIcon.style.display = isLight ? "block" : "none";
    }
  };

  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }

  // ------------------------------------------------------------------------
  // 2. Mobile Navigation Drawer
  // ------------------------------------------------------------------------
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinkItems.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ------------------------------------------------------------------------
  // 3. Navbar Scroll Shadow, Scroll Progress & Active Section Highlight
  // ------------------------------------------------------------------------
  const sections = document.querySelectorAll("main section[id]");
  const scrollProgress = document.getElementById("scrollProgress");

  const updateScrollState = () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 12);
    }

    if (scrollProgress) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }

    const scrollPosition = window.scrollY + 130;
    let activeId = "";
    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop) {
        activeId = section.id;
      }
    });

    navLinkItems.forEach((link) => {
      const target = link.getAttribute("href")?.slice(1);
      link.classList.toggle("active", target === activeId);
    });
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  // ------------------------------------------------------------------------
  // 4. Project Category Filtering
  // ------------------------------------------------------------------------
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      let visibleIdx = 0;
      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.remove("filter-enter");
        card.style.animationDelay = "";
        card.classList.toggle("hidden", !matches);

        if (matches) {
          void card.offsetWidth;
          card.style.animationDelay = `${Math.min(visibleIdx * 70, 210)}ms`;
          card.classList.add("filter-enter");
          visibleIdx++;
        }
      });
    });
  });

  // ------------------------------------------------------------------------
  // 5. Toast & Copy to Clipboard
  // ------------------------------------------------------------------------
  let toastTimeout;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  };

  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const text = button.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied "${text}" to clipboard`);
      } catch {
        const tempInput = document.createElement("input");
        tempInput.value = text;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        showToast(`Copied "${text}" to clipboard`);
      }
    });
  });

  // ------------------------------------------------------------------------
  // 6. Contact Form -> Direct Submission (FormSubmit) with Mailto Fallback
  // ------------------------------------------------------------------------
  if (contactForm) {
    const submitBtn = document.getElementById("contactSubmitBtn");
    const submitText = document.getElementById("contactSubmitText");
    const formStatus = document.getElementById("formStatus");
    const recipientEmail = "developersaurav9900@gmail.com";

    const setFormStatus = (type, text, mailtoUrl = "") => {
      if (!formStatus) return;
      formStatus.className = `form-status show ${type}`;
      formStatus.textContent = text;
      if (mailtoUrl) {
        const space = document.createTextNode(" ");
        const fallbackLink = document.createElement("a");
        fallbackLink.href = mailtoUrl;
        fallbackLink.textContent = "Send via email client instead";
        formStatus.appendChild(space);
        formStatus.appendChild(fallbackLink);
      }
    };

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const honey = document.getElementById("contactHoney")?.value || "";
      if (honey) return;

      const name = document.getElementById("senderName")?.value.trim() || "";
      const email = document.getElementById("senderEmail")?.value.trim() || "";
      const subject = document.getElementById("messageSubject")?.value.trim() || "Portfolio Inquiry";
      const message = document.getElementById("messageBody")?.value.trim() || "";

      if (!name || !email || !message) {
        setFormStatus("error", "Please fill in your name, email, and message.");
        return;
      }

      const body = `Hi Saurav,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
      const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (window.location.protocol === "file:") {
        setFormStatus(
          "error",
          "Direct web sending requires hosting over http/https (not file://).",
          mailtoUrl
        );
        showToast("Use a local server or deployed site for direct send");
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (submitText) submitText.textContent = "Sending...";
      if (formStatus) formStatus.className = "form-status";

      try {
        const response = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
            _replyto: email,
            _subject: `Portfolio Contact: ${subject}`,
            _template: "table",
            _captcha: "false"
          })
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok || (data.success !== true && data.success !== "true")) {
          throw new Error(data.message || "Unable to send message right now.");
        }

        contactForm.reset();
        setFormStatus("success", "Message sent successfully! Thank you for reaching out.");
        showToast("Message sent to Saurav!");
      } catch (error) {
        setFormStatus(
          "error",
          "Could not send directly right now. Please try again or",
          mailtoUrl
        );
        showToast("Failed to send message");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitText) submitText.textContent = "Send Message";
      }
    });
  }

  // ------------------------------------------------------------------------
  // 7. Scroll Reveal Observer (with staggered grid delays)
  // ------------------------------------------------------------------------
  const staggerGroups = document.querySelectorAll(
    ".skills-grid, .projects-grid, .timeline, .profiles-grid, .coursework-list"
  );
  staggerGroups.forEach((group) => {
    group.querySelectorAll(".reveal, .coursework-item").forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index * 80, 320)}ms`;
    });
  });

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // ------------------------------------------------------------------------
  // 8. Card Spotlight Pointer Glow
  // ------------------------------------------------------------------------
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion) {
    document.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
      });
    });

    // ----------------------------------------------------------------------
    // 9. Hero Role Typing Effect
    // ----------------------------------------------------------------------
    const typedRole = document.getElementById("typedRole");
    if (typedRole) {
      const roles = [
        "AI & ML Undergraduate · Aspiring Web & UI/UX Developer",
        "Java & MySQL Application Developer",
        "Responsive Frontend & Wireframe Designer"
      ];
      let roleIdx = 0;
      let charIdx = roles[0].length;
      let isDeleting = true;

      const tickRole = () => {
        const current = roles[roleIdx];
        if (isDeleting) {
          charIdx--;
          typedRole.textContent = current.slice(0, charIdx);
          if (charIdx === 0) {
            isDeleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            setTimeout(tickRole, 360);
            return;
          }
          setTimeout(tickRole, 28);
        } else {
          charIdx++;
          typedRole.textContent = current.slice(0, charIdx);
          if (charIdx === current.length) {
            isDeleting = true;
            setTimeout(tickRole, 2400);
            return;
          }
          setTimeout(tickRole, 45);
        }
      };

      setTimeout(tickRole, 2400);
    }
  }

  // ------------------------------------------------------------------------
  // 10. Smooth Scroll-Driven Frame Sequence (105 frames)
  // ------------------------------------------------------------------------
  const seqCanvas = document.getElementById("scrollSequenceCanvas");
  if (seqCanvas) {
    const ctx = seqCanvas.getContext("2d");
    const frameCount = 105;
    const frames = new Array(frameCount);
    let currentFrame = 0;
    let targetFrame = 0;
    let lastDrawnIndex = -1;
    let rafId = null;

    const getFrameSrc = (index) => {
      const num = String(index + 1).padStart(3, "0");
      return `scroll-frames/ezgif-frame-${num}.png`;
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      seqCanvas.width = Math.floor(window.innerWidth * dpr);
      seqCanvas.height = Math.floor(window.innerHeight * dpr);
      lastDrawnIndex = -1;
      drawFrame(Math.round(currentFrame));
    };

    const drawFrame = (index) => {
      const clamped = Math.max(0, Math.min(frameCount - 1, index));
      const img = frames[clamped];
      if (!ctx || !img || !img.complete || img.naturalWidth === 0) return;
      if (clamped === lastDrawnIndex) return;

      const cw = seqCanvas.width;
      const ch = seqCanvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
      lastDrawnIndex = clamped;
    };

    const updateTargetFrame = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollable)) : 0;
      targetFrame = progress * (frameCount - 1);
    };

    const animateSequence = () => {
      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) > 0.01) {
        currentFrame += diff * 0.12;
        drawFrame(Math.round(currentFrame));
        rafId = requestAnimationFrame(animateSequence);
      } else {
        currentFrame = targetFrame;
        drawFrame(Math.round(currentFrame));
        rafId = null;
      }
    };

    const kickAnimation = () => {
      if (prefersReducedMotion) return;
      updateTargetFrame();
      if (!rafId) {
        rafId = requestAnimationFrame(animateSequence);
      }
    };

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = getFrameSrc(i);
      if (i === 0) {
        img.onload = () => drawFrame(0);
      }
      frames[i] = img;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    if (!prefersReducedMotion) {
      window.addEventListener("scroll", kickAnimation, { passive: true });
      updateTargetFrame();
    }
  }
});
