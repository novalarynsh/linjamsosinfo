/**
 * Logika interaksi Portal Informasi Pelayanan
 * Bidang Perlindungan dan Jaminan Sosial — Dinas Sosial Kota Tangerang
 * Menggunakan Alpine.js dan GSAP (gsap + ScrollTrigger).
 */

function servicePortal() {
  const initialServices =
    typeof window !== "undefined" && Array.isArray(window.SERVICES_DATA)
      ? window.SERVICES_DATA
      : [];

  return {
    services: initialServices,
    searchQuery: "",
    selectedServiceId: initialServices.length > 0 ? initialServices[0].id : null,
    activeStep: 1,
    reducedMotion: false,
    indicatorStyle: {
      transform: "translate3d(0px, 0px, 0px)",
      width: "0px",
      height: "0px",
      opacity: "0"
    },

    _timelineTriggers: [],
    _orbitTweens: [],
    _staggerTween: null,
    _heroTween: null,
    _indicatorTween: null,
    _mockupTween: null,
    _resizeRaf: null,
    _paintRaf: null,
    _pendingIndicatorEl: null,
    _activeSpotlightCard: null,
    _mediaQuery: null,
    _boundMediaChange: null,
    _boundResize: null,
    _boundPointerMove: null,
    _boundPointerOut: null,

    /**
     * Inisialisasi state, GSAP ScrollTrigger, floating orbits, watcher Alpine, dan listener DOM.
     */
    init() {
      this.setupMotionPreference();
      this.registerGsapPlugins();

      if (typeof this.$watch === "function") {
        this.$watch("searchQuery", () => {
          const matches = this.filteredServices;
          if (
            matches.length > 0 &&
            !matches.some((service) => service.id === this.selectedServiceId)
          ) {
            this.selectedServiceId = matches[0].id;
            this.activeStep = 1;
          } else if (matches.length === 0) {
            this.activeStep = 1;
          }

          this.afterDomPaint(() => {
            this.refreshIcons();
            this.moveIndicator(null, false);
            this.animateServiceChange();
            this.initTimelineScroll();
            this.syncTimelineStepClasses();
            this.animatePhoneMockup(this.activeStep);
          });
        });

        this.$watch("selectedServiceId", () => {
          const targetEl = this._pendingIndicatorEl;
          this._pendingIndicatorEl = null;

          this.afterDomPaint(() => {
            this.refreshIcons();
            this.moveIndicator(targetEl, true);
            this.animateServiceChange();
            this.initTimelineScroll();
            this.syncTimelineStepClasses();
            this.animatePhoneMockup(this.activeStep);
          });
        });
      }

      this.bindWindowEvents();
      this.bindSpotlightEvents();

      this.afterDomPaint(() => {
        this.refreshIcons();
        this.animateHeroEntrance();
        this.initFloatingOrbits();
        this.moveIndicator(null, false);
        this.initTimelineScroll();
        this.syncTimelineStepClasses();
        this.animatePhoneMockup(this.activeStep);
      });
    },

    /**
     * Mendaftarkan plugin GSAP ScrollTrigger secara aman.
     */
    registerGsapPlugins() {
      if (
        typeof window !== "undefined" &&
        window.gsap &&
        window.ScrollTrigger &&
        typeof window.gsap.registerPlugin === "function"
      ) {
        window.gsap.registerPlugin(window.ScrollTrigger);
      }
    },

    /**
     * Mendeteksi dan memantau preferensi prefers-reduced-motion pengguna.
     */
    setupMotionPreference() {
      if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        this.reducedMotion = false;
        return;
      }

      this._mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      this.reducedMotion = Boolean(this._mediaQuery.matches);

      this._boundMediaChange = (event) => {
        this.reducedMotion = Boolean(event.matches);
        if (this.reducedMotion) {
          this.clearSpotlightCard();
          this.destroyFloatingOrbits();
        } else {
          this.initFloatingOrbits();
        }
        this.moveIndicator(null, false);
        this.initTimelineScroll();
        this.animatePhoneMockup(this.activeStep);
      };

      if (typeof this._mediaQuery.addEventListener === "function") {
        this._mediaQuery.addEventListener("change", this._boundMediaChange);
      } else if (typeof this._mediaQuery.addListener === "function") {
        this._mediaQuery.addListener(this._boundMediaChange);
      }
    },

    /**
     * Menjalankan callback setelah pembaruan DOM Alpine dan frame layout berikutnya.
     * @param {Function} callback
     */
    afterDomPaint(callback) {
      if (typeof callback !== "function") return;

      const scheduleFrame = () => {
        if (
          typeof window !== "undefined" &&
          typeof window.requestAnimationFrame === "function"
        ) {
          if (this._paintRaf && typeof window.cancelAnimationFrame === "function") {
            window.cancelAnimationFrame(this._paintRaf);
          }
          this._paintRaf = window.requestAnimationFrame(() => {
            this._paintRaf = null;
            callback();
          });
        } else {
          callback();
        }
      };

      if (typeof this.$nextTick === "function") {
        this.$nextTick(scheduleFrame);
      } else {
        scheduleFrame();
      }
    },

    /**
     * Mengambil data layanan berdasarkan ID.
     * @param {string|null} serviceId
     * @returns {object|null}
     */
    getServiceById(serviceId) {
      if (!serviceId) return null;
      return this.services.find((service) => service.id === serviceId) || null;
    },

    /**
     * Memfilter layanan berdasarkan judul, kategori, ringkasan, dokumen, dan alur.
     * @returns {Array<object>}
     */
    get filteredServices() {
      const query = (this.searchQuery || "").trim().toLowerCase();
      if (!query) {
        return this.services;
      }

      const tokens = query.split(/\s+/).filter(Boolean);

      return this.services.filter((service) => {
        const stepsText = Array.isArray(service.steps)
          ? service.steps
              .map((step) => `${step.actor || ""} ${step.description || ""}`)
              .join(" ")
          : "";

        const searchableText = [
          service.title,
          service.shortTitle,
          service.categoryTag,
          service.whatIsIt,
          service.purposeOrTarget,
          service.importantNote,
          Array.isArray(service.documents) ? service.documents.join(" ") : "",
          stepsText
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return tokens.every((token) => searchableText.includes(token));
      });
    },

    /**
     * Mengembalikan objek layanan yang sedang aktif dipilih.
     * @returns {object|null}
     */
    get selectedService() {
      const matches = this.filteredServices;
      if (matches.length === 0) return null;
      return (
        matches.find((service) => service.id === this.selectedServiceId) ||
        matches[0]
      );
    },

    /**
     * Mengembalikan objek langkah aktif untuk visualizer mockup HP.
     * @returns {object|null}
     */
    get activeStepData() {
      const service = this.selectedService;
      if (!service || !Array.isArray(service.steps) || service.steps.length === 0) {
        return null;
      }

      return (
        service.steps.find((step) => step.stepNumber === this.activeStep) ||
        service.steps[0]
      );
    },

    /**
     * Persentase progres langkah aktif (0 - 100) untuk indikator visual di mockup HP.
     * @returns {number}
     */
    get activeStepProgress() {
      const service = this.selectedService;
      if (!service || !Array.isArray(service.steps) || service.steps.length === 0) {
        return 0;
      }

      const total = service.steps.length;
      const index = service.steps.findIndex(
        (step) => step.stepNumber === this.activeStep
      );
      const current = index >= 0 ? index + 1 : 1;
      return Math.round((current / total) * 100);
    },

    /**
     * Menghapus kata kunci pencarian dan mengembalikan seluruh daftar layanan.
     */
    clearSearch() {
      this.searchQuery = "";
      if (
        !this.selectedServiceId ||
        !this.getServiceById(this.selectedServiceId)
      ) {
        this.selectedServiceId =
          this.services.length > 0 ? this.services[0].id : null;
        this.activeStep = 1;
      }

      this.afterDomPaint(() => {
        this.refreshIcons();
        this.moveIndicator(null, false);
        this.initTimelineScroll();
        this.syncTimelineStepClasses();
        this.animatePhoneMockup(this.activeStep);
      });
    },

    /**
     * Memilih layanan aktif, mereset langkah mockup ke 1, dan memicu transisi visual.
     * @param {string} serviceId
     * @param {HTMLElement|null} [el=null]
     */
    selectService(serviceId, el = null) {
      const target = this.getServiceById(serviceId);
      if (!target) return;

      const isSameService = this.selectedServiceId === target.id;
      this.activeStep = 1;
      this._pendingIndicatorEl = el;
      this.selectedServiceId = target.id;

      if (isSameService) {
        this._pendingIndicatorEl = null;
        this.afterDomPaint(() => {
          this.moveIndicator(el, true);
          this.animateServiceChange();
          this.syncTimelineStepClasses();
          this.animatePhoneMockup(this.activeStep);
          this.refreshScrollTrigger();
        });
      }
    },

    /**
     * Menggeser indikator navigasi dengan efek magnetik lentur mengikuti tombol layanan.
     * @param {HTMLElement|null} [el=null]
     * @param {boolean} [animate=true]
     */
    moveIndicator(el = null, animate = true) {
      if (typeof document === "undefined") return;

      const track =
        (this.$refs && this.$refs.navTrack) ||
        document.querySelector("[data-nav-track], .service-nav-track");

      if (!track) return;

      const indicatorEl =
        (this.$refs && this.$refs.navIndicator) ||
        track.querySelector("[data-nav-indicator], .service-nav-indicator");

      const activeTab =
        (el && typeof el.getBoundingClientRect === "function" ? el : null) ||
        (this.selectedServiceId &&
          track.querySelector(`[data-service-tab="${this.selectedServiceId}"]`)) ||
        track.querySelector(
          '[aria-selected="true"], [aria-current="true"], .is-active'
        );

      const gsap = typeof window !== "undefined" ? window.gsap : null;

      if (!activeTab || this.filteredServices.length === 0) {
        this.indicatorStyle = {
          transform: "translate3d(0px, 0px, 0px)",
          width: "0px",
          height: "0px",
          opacity: "0"
        };

        if (indicatorEl) {
          if (gsap) {
            gsap.set(indicatorEl, { opacity: 0 });
          } else {
            indicatorEl.style.opacity = "0";
          }
        }
        return;
      }

      const trackRect = track.getBoundingClientRect();
      const tabRect = activeTab.getBoundingClientRect();
      const x =
        activeTab.offsetParent === track
          ? Math.round(activeTab.offsetLeft)
          : Math.round(
              tabRect.left - trackRect.left - track.clientLeft + track.scrollLeft
            );
      const y =
        activeTab.offsetParent === track
          ? Math.round(activeTab.offsetTop)
          : Math.round(
              tabRect.top - trackRect.top - track.clientTop + track.scrollTop
            );
      const width = Math.round(tabRect.width);
      const height = Math.round(tabRect.height);

      this.indicatorStyle = {
        transform: `translate3d(${x}px, ${y}px, 0px)`,
        width: `${width}px`,
        height: `${height}px`,
        opacity: "1"
      };

      if (!indicatorEl) return;

      if (this._indicatorTween && typeof this._indicatorTween.kill === "function") {
        this._indicatorTween.kill();
      }

      if (gsap) {
        if (animate && !this.reducedMotion) {
          if (typeof gsap.timeline === "function") {
            const tl = gsap.timeline();
            tl.to(indicatorEl, {
              x,
              y,
              width,
              height,
              scaleX: 1.06,
              scaleY: 0.94,
              opacity: 1,
              duration: 0.24,
              ease: "power2.out",
              overwrite: "auto"
            }).to(indicatorEl, {
              scaleX: 1,
              scaleY: 1,
              duration: 0.28,
              ease: "back.out(1.7)"
            });
            this._indicatorTween = tl;
          } else {
            this._indicatorTween = gsap.to(indicatorEl, {
              x,
              y,
              width,
              height,
              scaleX: 1,
              scaleY: 1,
              opacity: 1,
              duration: 0.42,
              ease: "back.out(1.4)",
              overwrite: "auto"
            });
          }
        } else {
          gsap.set(indicatorEl, {
            x,
            y,
            width,
            height,
            scaleX: 1,
            scaleY: 1,
            opacity: 1
          });
        }
      } else {
        indicatorEl.style.transform = `translate3d(${x}px, ${y}px, 0px)`;
        indicatorEl.style.width = `${width}px`;
        indicatorEl.style.height = `${height}px`;
        indicatorEl.style.opacity = "1";
      }
    },

    /**
     * Memperbarui langkah aktif untuk sinkronisasi timeline kiri & mockup HP kanan.
     * @param {number} stepNumber
     */
    setActiveStep(stepNumber) {
      const service = this.selectedService;
      if (!service || !Array.isArray(service.steps) || service.steps.length === 0) {
        return;
      }

      const parsed = Number(stepNumber);
      const targetStep =
        service.steps.find((step) => step.stepNumber === parsed) ||
        service.steps[0];

      const nextStepNumber = targetStep.stepNumber;
      const hasChanged = this.activeStep !== nextStepNumber;
      this.activeStep = nextStepNumber;

      this.syncTimelineStepClasses();
      if (hasChanged) {
        this.afterDomPaint(() => {
          this.refreshIcons();
          this.animatePhoneMockup(nextStepNumber);
        });
      }
    },

    /**
     * Menyelaraskan kelas .is-active dan .is-reached pada daftar langkah alur pelayanan.
     */
    syncTimelineStepClasses() {
      if (typeof document === "undefined") return;
      const steps = Array.from(
        document.querySelectorAll("[data-timeline-step], .timeline-step")
      );
      if (steps.length === 0) return;

      steps.forEach((stepEl, idx) => {
        const attrStep = Number(stepEl.getAttribute("data-timeline-step"));
        const stepNum = Number.isFinite(attrStep) && attrStep > 0 ? attrStep : idx + 1;
        stepEl.classList.toggle("is-active", stepNum === this.activeStep);
        stepEl.classList.toggle("is-reached", stepNum <= this.activeStep);
      });
    },

    /**
     * Menganimasikan mockup HP 'Our App Screenshot' (staggered cards, badge, dan SVG stroke path).
     * @param {number} stepNumber
     */
    animatePhoneMockup(stepNumber) {
      if (typeof document === "undefined") return;

      const mockupRoot = document.querySelector(
        "[data-phone-mockup], .phone-mockup, .phone-screen"
      );
      if (!mockupRoot) return;

      if (this._mockupTween && typeof this._mockupTween.kill === "function") {
        this._mockupTween.kill();
      }

      const cards = Array.from(
        mockupRoot.querySelectorAll(
          "[data-mockup-card], .phone-step-card, [data-mockup-animate]"
        )
      );
      const badges = Array.from(
        mockupRoot.querySelectorAll("[data-mockup-badge], .phone-step-badge")
      );
      const routePaths = Array.from(
        mockupRoot.querySelectorAll("[data-mockup-route], .phone-route-path")
      );

      const gsap = typeof window !== "undefined" ? window.gsap : null;
      if (!gsap || this.reducedMotion) {
        cards.forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "none";
        });
        badges.forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "none";
        });
        routePaths.forEach((path) => {
          path.style.strokeDashoffset = "0";
        });
        return;
      }

      const tl =
        typeof gsap.timeline === "function" ? gsap.timeline() : null;

      if (cards.length > 0) {
        const tween = gsap.fromTo(
          cards,
          { opacity: 0, y: 14, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.42,
            stagger: 0.06,
            ease: "back.out(1.4)",
            clearProps: "transform"
          }
        );
        if (tl && typeof tl.add === "function") {
          tl.add(tween, 0);
        } else {
          this._mockupTween = tween;
        }
      }

      if (badges.length > 0) {
        const badgeTween = gsap.fromTo(
          badges,
          { scale: 0.9, opacity: 0.6 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            ease: "back.out(1.7)",
            clearProps: "transform"
          }
        );
        if (tl && typeof tl.add === "function") {
          tl.add(badgeTween, 0.04);
        }
      }

      routePaths.forEach((path) => {
        const totalLength =
          typeof path.getTotalLength === "function"
            ? Math.max(1, Math.round(path.getTotalLength()))
            : 240;

        const progressRatio = Math.max(
          0.15,
          Math.min(1, this.activeStepProgress / 100 || (stepNumber ? 0.5 : 1))
        );
        const targetOffset = Math.round(totalLength * (1 - progressRatio));

        path.style.strokeDasharray = String(totalLength);
        const routeTween = gsap.fromTo(
          path,
          { strokeDashoffset: totalLength },
          {
            strokeDashoffset: targetOffset,
            duration: 0.55,
            ease: "power2.out"
          }
        );
        if (tl && typeof tl.add === "function") {
          tl.add(routeTween, 0.05);
        } else if (!this._mockupTween) {
          this._mockupTween = routeTween;
        }
      });

      if (tl) {
        this._mockupTween = tl;
      }
    },

    /**
     * Animasi staggered reveal elemen hero saat halaman dimuat.
     */
    animateHeroEntrance() {
      if (typeof document === "undefined") return;
      const targets = Array.from(
        document.querySelectorAll('[data-animate="hero"], .hero-stagger')
      );
      if (targets.length === 0) return;

      if (this._heroTween && typeof this._heroTween.kill === "function") {
        this._heroTween.kill();
      }

      const gsap = typeof window !== "undefined" ? window.gsap : null;
      if (!gsap || this.reducedMotion) {
        targets.forEach((item) => {
          item.style.opacity = "1";
          item.style.transform = "none";
        });
        return;
      }

      this._heroTween = gsap.fromTo(
        targets,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.52,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform"
        }
      );
    },

    /**
     * Animasi staggered fade-up pada konten panel setiap kali pengguna berganti layanan.
     */
    animateServiceChange() {
      if (typeof document === "undefined") return;

      const panel =
        document.querySelector("[data-service-panel], .service-panel") ||
        document;
      const targets = Array.from(
        panel.querySelectorAll('.stagger-item, [data-animate="stagger"]')
      );
      if (targets.length === 0) return;

      if (this._staggerTween && typeof this._staggerTween.kill === "function") {
        this._staggerTween.kill();
      }

      const gsap = typeof window !== "undefined" ? window.gsap : null;
      if (!gsap || this.reducedMotion) {
        targets.forEach((item) => {
          item.style.opacity = "1";
          item.style.transform = "none";
        });
        return;
      }

      this._staggerTween = gsap.fromTo(
        targets,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.48,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform"
        }
      );
    },

    /**
     * Menghentikan seluruh animasi floating orbit sebelum membangun ulang atau destroy.
     */
    destroyFloatingOrbits() {
      if (Array.isArray(this._orbitTweens)) {
        this._orbitTweens.forEach((tween) => {
          if (tween && typeof tween.kill === "function") {
            tween.kill();
          }
        });
      }
      this._orbitTweens = [];
    },

    /**
     * Animasi bola melayang (floating orbit) lembut pada elemen dekoratif latar belakang.
     */
    initFloatingOrbits() {
      this.destroyFloatingOrbits();
      if (typeof document === "undefined" || this.reducedMotion) return;

      const gsap = typeof window !== "undefined" ? window.gsap : null;
      if (!gsap) return;

      const orbs = Array.from(
        document.querySelectorAll("[data-floating-orb], .floating-orb, .orbit-ball")
      );
      if (orbs.length === 0) return;

      orbs.forEach((orb, idx) => {
        const direction = idx % 2 === 0 ? 1 : -1;
        const tween = gsap.to(orb, {
          x: direction * (14 + (idx % 3) * 8),
          y: -direction * (18 + (idx % 4) * 6),
          rotation: direction * 8,
          duration: 5.5 + (idx % 3) * 1.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
        this._orbitTweens.push(tween);
      });
    },

    /**
     * Menghapus seluruh ScrollTrigger timeline sebelumnya sebelum membangun ulang.
     */
    destroyTimelineScroll() {
      if (Array.isArray(this._timelineTriggers)) {
        this._timelineTriggers.forEach((trigger) => {
          if (trigger && typeof trigger.kill === "function") {
            trigger.kill();
          }
        });
      }
      this._timelineTriggers = [];
    },

    /**
     * Menghitung ulang posisi seluruh ScrollTrigger aktif secara aman.
     */
    refreshScrollTrigger() {
      if (
        typeof window !== "undefined" &&
        window.ScrollTrigger &&
        typeof window.ScrollTrigger.refresh === "function"
      ) {
        window.ScrollTrigger.refresh();
      }
    },

    /**
     * Menghubungkan ScrollTrigger ke timeline kiri agar mockup HP kanan bertransisi otomatis saat scroll.
     */
    initTimelineScroll() {
      this.destroyTimelineScroll();
      if (typeof document === "undefined") return;

      const containers = Array.from(
        document.querySelectorAll("[data-timeline], .timeline-container")
      ).filter((container) => container.offsetParent !== null);

      if (containers.length === 0) {
        this.refreshScrollTrigger();
        return;
      }

      const gsap = typeof window !== "undefined" ? window.gsap : null;
      const ScrollTrigger =
        typeof window !== "undefined" ? window.ScrollTrigger : null;

      containers.forEach((container) => {
        const progressEl = container.querySelector(
          "[data-timeline-progress], .timeline-progress"
        );
        const steps = Array.from(
          container.querySelectorAll("[data-timeline-step], .timeline-step")
        );

        if (!gsap || !ScrollTrigger || this.reducedMotion) {
          if (progressEl) {
            progressEl.style.transform = "scaleY(1)";
          }
          steps.forEach((step) => {
            step.classList.add("is-reached");
            step.style.opacity = "1";
            step.style.transform = "none";
          });
          this.syncTimelineStepClasses();
          return;
        }

        if (progressEl) {
          const lineTween = gsap.fromTo(
            progressEl,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top 72%",
                end: "bottom 82%",
                scrub: 0.25,
                invalidateOnRefresh: true
              }
            }
          );

          if (lineTween && lineTween.scrollTrigger) {
            this._timelineTriggers.push(lineTween.scrollTrigger);
          }
        }

        steps.forEach((step, idx) => {
          const attrStep = Number(step.getAttribute("data-timeline-step"));
          const stepNumber =
            Number.isFinite(attrStep) && attrStep > 0 ? attrStep : idx + 1;

          const stepTween = gsap.fromTo(
            step,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.42,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: step,
                start: "top 90%",
                toggleActions: "play none none none"
              }
            }
          );

          if (stepTween && stepTween.scrollTrigger) {
            this._timelineTriggers.push(stepTween.scrollTrigger);
          }

          if (typeof ScrollTrigger.create === "function") {
            const syncTrigger = ScrollTrigger.create({
              trigger: step,
              start: "top 58%",
              end: "bottom 42%",
              onEnter: () => this.setActiveStep(stepNumber),
              onEnterBack: () => this.setActiveStep(stepNumber)
            });
            this._timelineTriggers.push(syncTrigger);
          }
        });
      });

      this.syncTimelineStepClasses();
      this.refreshScrollTrigger();
      if (
        typeof window !== "undefined" &&
        typeof window.requestAnimationFrame === "function"
      ) {
        window.requestAnimationFrame(() => {
          this.refreshScrollTrigger();
        });
      }
    },

    /**
     * Memantau resize layar dan pemuatan font untuk akurasi indikator & ScrollTrigger.
     */
    bindWindowEvents() {
      if (typeof window === "undefined") return;

      this._boundResize = () => {
        if (this._resizeRaf) {
          window.cancelAnimationFrame(this._resizeRaf);
        }
        this._resizeRaf = window.requestAnimationFrame(() => {
          this.moveIndicator(null, false);
          if (
            window.ScrollTrigger &&
            typeof window.ScrollTrigger.refresh === "function"
          ) {
            window.ScrollTrigger.refresh();
          }
        });
      };

      window.addEventListener("resize", this._boundResize, { passive: true });

      if (
        typeof document !== "undefined" &&
        document.fonts &&
        document.fonts.ready &&
        typeof document.fonts.ready.then === "function"
      ) {
        document.fonts.ready.then(() => {
          this.moveIndicator(null, false);
          if (
            window.ScrollTrigger &&
            typeof window.ScrollTrigger.refresh === "function"
          ) {
            window.ScrollTrigger.refresh();
          }
        });
      }
    },

    /**
     * Mereset highlight spotlight pada kartu yang sebelumnya aktif.
     */
    clearSpotlightCard() {
      if (this._activeSpotlightCard) {
        this._activeSpotlightCard.style.setProperty("--spotlight-opacity", "0");
        this._activeSpotlightCard = null;
      }
    },

    /**
     * Menghubungkan efek spotlight shadow interaktif pada .spotlight-card & .civic-card.
     */
    bindSpotlightEvents() {
      if (typeof document === "undefined") return;

      this._boundPointerMove = (event) => {
        const target = event.target;
        const card =
          target && typeof target.closest === "function"
            ? target.closest(".spotlight-card, .civic-card")
            : null;

        if (this._activeSpotlightCard && this._activeSpotlightCard !== card) {
          this._activeSpotlightCard.style.setProperty("--spotlight-opacity", "0");
        }

        if (!card || this.reducedMotion) {
          this._activeSpotlightCard = null;
          return;
        }

        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--spotlight-x", `${x}px`);
        card.style.setProperty("--spotlight-y", `${y}px`);
        card.style.setProperty("--spotlight-opacity", "1");
        this._activeSpotlightCard = card;
      };

      this._boundPointerOut = (event) => {
        const target = event.target;
        const card =
          target && typeof target.closest === "function"
            ? target.closest(".spotlight-card, .civic-card")
            : null;
        if (!card) return;

        if (!event.relatedTarget || !card.contains(event.relatedTarget)) {
          card.style.setProperty("--spotlight-opacity", "0");
          if (this._activeSpotlightCard === card) {
            this._activeSpotlightCard = null;
          }
        }
      };

      document.addEventListener("pointermove", this._boundPointerMove, {
        passive: true
      });
      document.addEventListener("pointerout", this._boundPointerOut, {
        passive: true
      });
    },

    /**
     * Merender ulang ikon Lucide secara aman setelah pembaruan DOM.
     */
    refreshIcons() {
      if (
        typeof window !== "undefined" &&
        window.lucide &&
        typeof window.lucide.createIcons === "function"
      ) {
        window.lucide.createIcons();
      }
    },

    /**
     * Membersihkan seluruh ScrollTrigger, tween GSAP, dan listener saat komponen dihancurkan.
     */
    destroy() {
      this.destroyTimelineScroll();
      this.destroyFloatingOrbits();
      this.clearSpotlightCard();

      if (this._heroTween && typeof this._heroTween.kill === "function") {
        this._heroTween.kill();
      }
      if (this._staggerTween && typeof this._staggerTween.kill === "function") {
        this._staggerTween.kill();
      }
      if (
        this._indicatorTween &&
        typeof this._indicatorTween.kill === "function"
      ) {
        this._indicatorTween.kill();
      }
      if (this._mockupTween && typeof this._mockupTween.kill === "function") {
        this._mockupTween.kill();
      }

      if (typeof window !== "undefined") {
        if (this._resizeRaf) {
          window.cancelAnimationFrame(this._resizeRaf);
        }
        if (this._paintRaf) {
          window.cancelAnimationFrame(this._paintRaf);
        }
        if (this._boundResize) {
          window.removeEventListener("resize", this._boundResize);
        }
      }

      if (this._mediaQuery && this._boundMediaChange) {
        if (typeof this._mediaQuery.removeEventListener === "function") {
          this._mediaQuery.removeEventListener("change", this._boundMediaChange);
        } else if (typeof this._mediaQuery.removeListener === "function") {
          this._mediaQuery.removeListener(this._boundMediaChange);
        }
      }

      if (typeof document !== "undefined") {
        if (this._boundPointerMove) {
          document.removeEventListener("pointermove", this._boundPointerMove);
        }
        if (this._boundPointerOut) {
          document.removeEventListener("pointerout", this._boundPointerOut);
        }
      }
    }
  };
}

if (typeof window !== "undefined") {
  window.servicePortal = servicePortal;
}

if (typeof document !== "undefined") {
  document.addEventListener("alpine:init", () => {
    if (
      typeof window !== "undefined" &&
      window.Alpine &&
      typeof window.Alpine.data === "function"
    ) {
      window.Alpine.data("servicePortal", servicePortal);
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    if (
      typeof window !== "undefined" &&
      window.lucide &&
      typeof window.lucide.createIcons === "function"
    ) {
      window.lucide.createIcons();
    }
  });
}
