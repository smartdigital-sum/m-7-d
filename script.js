/* ─── CURSOR ─── */
      const cur = document.getElementById("cursor");
      const ring = document.getElementById("cursor-ring");
      let mx = 0,
        my = 0,
        rx = 0,
        ry = 0;
      document.addEventListener("mousemove", (e) => {
        mx = e.clientX;
        my = e.clientY;
        cur.style.left = mx + "px";
        cur.style.top = my + "px";
      });
      (function animRing() {
        rx += (mx - rx) * 0.12;
        ry += (my - ry) * 0.12;
        ring.style.left = rx + "px";
        ring.style.top = ry + "px";
        requestAnimationFrame(animRing);
      })();

      /* ─── CANVAS PARTICLES ─── */
      const canvas = document.getElementById("bg-canvas");
      const ctx = canvas.getContext("2d");
      let W,
        H,
        particles = [];
      function resize() {
        W = canvas.width = innerWidth;
        H = canvas.height = innerHeight;
      }
      resize();
      window.addEventListener("resize", resize);
      class Particle {
        constructor() {
          this.reset();
        }
        reset() {
          this.x = Math.random() * W;
          this.y = Math.random() * H;
          this.r = Math.random() * 1.2 + 0.2;
          this.vx = (Math.random() - 0.5) * 0.3;
          this.vy = (Math.random() - 0.5) * 0.3;
          this.a = Math.random() * 0.6 + 0.1;
        }
        update() {
          this.x += this.vx;
          this.y += this.vy;
          if (this.x < 0 || this.x > W || this.y < 0 || this.y > H)
            this.reset();
        }
        draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0,229,255,${this.a})`;
          ctx.fill();
        }
      }
      // Circuit lines
      class Line {
        constructor() {
          this.reset();
        }
        reset() {
          this.x = Math.random() * W;
          this.y = Math.random() * H;
          this.len = Math.random() * 80 + 20;
          this.horiz = Math.random() > 0.5;
          this.a = Math.random() * 0.15 + 0.03;
          this.speed = Math.random() * 0.4 + 0.1;
          this.prog = 0;
        }
        update() {
          this.prog += this.speed;
          if (this.prog > this.len + 20) this.reset();
        }
        draw() {
          const p = Math.min(this.prog, this.len) / this.len;
          ctx.beginPath();
          if (this.horiz) {
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x + this.len * p, this.y);
          } else {
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x, this.y + this.len * p);
          }
          ctx.strokeStyle = `rgba(41,121,255,${this.a})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
      for (let i = 0; i < 120; i++) particles.push(new Particle());
      const lines = [];
      for (let i = 0; i < 30; i++) lines.push(new Line());
      function drawCanvas() {
        ctx.clearRect(0, 0, W, H);
        // Connect nearby particles
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x,
              dy = particles[i].y - particles[j].y,
              d = Math.sqrt(dx * dx + dy * dy);
            if (d < 100) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = `rgba(0,229,255,${0.12 * (1 - d / 100)})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        }
        particles.forEach((p) => {
          p.update();
          p.draw();
        });
        lines.forEach((l) => {
          l.update();
          l.draw();
        });
        requestAnimationFrame(drawCanvas);
      }
      drawCanvas();

      /* ─── PRODUCT DATA ─── */
      // img: replace placeholder URL with a local path e.g. "images/galaxy-s25.jpg"
      const products = [
        {
          emoji: "📱",
          brand: "Samsung",
          name: "Galaxy S25 Ultra",
          spec: '12GB RAM • 256GB • 6.8" AMOLED',
          price: "₹1,24,999",
          old: "₹1,34,999",
          badge: "New",
          cat: "phones",
          img: "https://placehold.co/220x160/1e88e5/ffffff?text=Galaxy+S25",
        },
        {
          emoji: "📱",
          brand: "Apple",
          name: "iPhone 16 Pro",
          spec: "A18 Pro • 256GB • Titanium",
          price: "₹1,19,900",
          old: null,
          badge: "Hot",
          cat: "phones",
          img: "https://placehold.co/220x160/424242/ffffff?text=iPhone+16+Pro",
        },
        {
          emoji: "💻",
          brand: "ASUS",
          name: "ROG Zephyrus G14",
          spec: "Ryzen 9 • RTX 4060 • 16GB RAM",
          price: "₹1,04,990",
          old: "₹1,19,990",
          badge: "Sale",
          cat: "laptops",
          img: "https://placehold.co/220x160/c62828/ffffff?text=ROG+Zephyrus",
        },
        {
          emoji: "💻",
          brand: "HP",
          name: "Spectre x360",
          spec: "Intel i7 • 16GB RAM • 1TB SSD",
          price: "₹89,990",
          old: null,
          badge: "New",
          cat: "laptops",
          img: "https://placehold.co/220x160/43a047/ffffff?text=HP+Spectre+x360",
        },
        {
          emoji: "🎧",
          brand: "Sony",
          name: "WH-1000XM5",
          spec: "ANC • 30hr Battery • Hi-Res",
          price: "₹24,990",
          old: "₹29,990",
          badge: "Sale",
          cat: "audio",
          img: "https://placehold.co/220x160/6a1b9a/ffffff?text=Sony+WH-1000XM5",
        },
        {
          emoji: "🎧",
          brand: "Nothing",
          name: "Ear (3)",
          spec: "ChatGPT Integration • LHDC",
          price: "₹6,499",
          old: "₹7,499",
          badge: "Hot",
          cat: "audio",
          img: "https://placehold.co/220x160/0277bd/ffffff?text=Nothing+Ear+3",
        },
        {
          emoji: "⌚",
          brand: "Apple",
          name: "Watch Series 10",
          spec: "45mm • GPS + Cellular • Always-On",
          price: "₹44,900",
          old: null,
          badge: "New",
          cat: "wearables",
          img: "https://placehold.co/220x160/558b2f/ffffff?text=Apple+Watch+S10",
        },
        {
          emoji: "⌚",
          brand: "Noise",
          name: "Icon 3 Ultra",
          spec: "AMOLED • IP68 • BT Calling",
          price: "₹3,999",
          old: "₹5,999",
          badge: "Sale",
          cat: "wearables",
          img: "https://placehold.co/220x160/00838f/ffffff?text=Noise+Icon+3",
        },
      ];
      let activeFilter = "all";
      var compareListNT = []; // declared early so renderProducts can access it
      function renderProducts(filter) {
        const grid = document.getElementById("productsGrid");
        const filtered =
          filter === "all"
            ? products
            : products.filter((p) => p.cat === filter);
        grid.innerHTML = filtered
          .map(
            (p, i) => `
    <div class="prod-card reveal reveal-delay-${(i % 4) + 1}" style="--i:${i}">
      <div class="prod-img" onclick="openQuickView('${p.name}')" style="cursor: pointer;" title="Quick View">
        <span class="${p.badge === "Hot" ? "prod-badge hot" : p.badge === "Sale" ? "prod-badge sale" : "prod-badge"}">${p.badge}</span>
        ${p.img
          ? `<img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;border-radius:inherit;" onerror="this.style.display='none'">`
          : `<span style="position:relative;z-index:1">${p.emoji}</span>`
        }
      </div>
      <div class="prod-body">
        <div class="prod-brand">${p.brand}</div>
        <div class="prod-name">${p.name}</div>
        <div class="prod-spec">${p.spec}</div>
        <div class="prod-footer">
          <div class="prod-price">${p.price}${p.old ? `<span class="old">${p.old}</span>` : ""}</div>
          <button class="prod-btn" onclick="showToast('🛒','${p.name} added! Visit our store.')">Add to Cart</button>
        </div>
      </div>
    </div>`,
          )
          .join("");
        // Re-observe
        document.querySelectorAll(".reveal").forEach((el) => {
          if (!el.classList.contains("visible")) observer.observe(el);
        });
      }
      window.filterTab = function(btn, filter) {
        document
          .querySelectorAll(".tab")
          .forEach((t) => t.classList.remove("active"));
        btn.classList.add("active");
        renderProducts(filter);
      }
      /* ─── SCROLL REVEAL ─── */
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
              observer.unobserve(e.target);
            }
          });
        },
        { threshold: 0.01 }, // lowered threshold so it triggers earlier
      );
      window.observeAll = function() {
        document
          .querySelectorAll(".reveal")
          .forEach((el) => observer.observe(el));
      }
      window.observeAll();

      renderProducts("all");

      /* ─── STAT COUNTER ─── */
      function animCounter(el, target, suffix = "") {
        let c = 0;
        const step = Math.ceil(target / 60);
        const t = setInterval(() => {
          c = Math.min(c + step, target);
          el.textContent = c.toLocaleString() + (suffix || "");
          if (c >= target) clearInterval(t);
        }, 30);
      }
      const statsObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              document.querySelectorAll("[data-target]").forEach((el) => {
                animCounter(
                  el,
                  +el.dataset.target,
                  el
                    .closest(".stat")
                    .querySelector(".stat-label")
                    .textContent.includes("Year")
                    ? ""
                    : "+",
                );
              });
              statsObs.disconnect();
            }
          });
        },
        { threshold: 0.5 },
      );
      const statsSection = document.querySelector(".hero-stats");
      if (statsSection) statsObs.observe(statsSection);

      /* ─── COUNTDOWN TIMER ─── */
      function startCountdown() {
        const end = new Date();
        end.setHours(23, 59, 59, 999);
        function tick() {
          const now = new Date(),
            diff = end - now;
          if (diff <= 0) {
            document.getElementById("cdH").textContent =
              document.getElementById("cdM").textContent =
              document.getElementById("cdS").textContent =
                "00";
            return;
          }
          const h = Math.floor(diff / 3600000),
            m = Math.floor((diff % 3600000) / 60000),
            s = Math.floor((diff % 60000) / 1000);
          document.getElementById("cdH").textContent = String(h).padStart(
            2,
            "0",
          );
          document.getElementById("cdM").textContent = String(m).padStart(
            2,
            "0",
          );
          document.getElementById("cdS").textContent = String(s).padStart(
            2,
            "0",
          );
        }
        tick();
        setInterval(tick, 1000);
      }
      startCountdown();

      /* ─── TOAST ─── */
      let toastTimer;
      window.showToast = function(icon, msg) {
        const t = document.getElementById("toast");
        if(!t) return;
        const toastIcon = document.getElementById("toastIcon");
        const toastMsg = document.getElementById("toastMsg");
        if (toastIcon) toastIcon.textContent = icon;
        if (toastMsg) toastMsg.innerHTML = msg;
        t.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => t.classList.remove("show"), 3500);
      }

      /* ─── NAVBAR SCROLL ─── */
      window.addEventListener("scroll", () => {
        document.querySelector("nav").style.background =
          scrollY > 60 ? "rgba(5,8,17,.9)" : "rgba(5,8,17,.65)";
      });

      /* ─── HAMBURGER & MOBILE MENU ─── */
      const hamburger = document.getElementById("hamburger");
      const mobileMenu = document.getElementById("mobileMenu");
      const mobileMenuOverlay = document.getElementById("mobileMenuOverlay");

      window.toggleMobileMenu = function() {
        if (!mobileMenu || !hamburger || !mobileMenuOverlay) return;
        const isOpen = mobileMenu.classList.contains("open");
        if (isOpen) {
          window.closeMobileMenu();
        } else {
          mobileMenu.classList.add("open");
          mobileMenuOverlay.classList.add("show");
          hamburger.classList.add("open");
        }
      }

      window.closeMobileMenu = function() {
        if (!mobileMenu || !hamburger || !mobileMenuOverlay) return;
        mobileMenu.classList.remove("open");
        mobileMenuOverlay.classList.remove("show");
        hamburger.classList.remove("open");
      }

      /* ─── SEARCH FUNCTIONALITY ─── */
      const searchContainer = document.querySelector(".search-container");
      const searchDropdown = document.getElementById("searchDropdown");
      const searchInput = document.getElementById("searchInput");
      const searchResults = document.getElementById("searchResults");

      window.toggleSearch = function() {
        if (!searchDropdown || !searchInput) return;
        const isShowing = searchDropdown.classList.contains("show");
        if (isShowing) {
          searchDropdown.classList.remove("show");
        } else {
          searchDropdown.classList.add("show");
          searchInput.focus();
        }
      }

      window.handleSearch = function(val) {
        if (!searchDropdown || !searchResults) return;
        const query = val.toLowerCase().trim();
        
        if (query.length === 0) {
          searchResults.innerHTML = "";
          return;
        }

        const filtered = products.filter(p => p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query) || p.cat.toLowerCase().includes(query));
        
        if (filtered.length > 0) {
          searchResults.innerHTML = filtered.map(p => `
            <div class="search-result-item" onclick="openQuickView('${p.name.replace(/'/g, "\\'")}'); toggleSearch(); searchInput.value=''; handleSearch('')">
              <span class="search-result-emoji">${p.emoji}</span>
              <div class="search-result-info">
                <div class="search-result-name">${p.name}</div>
                <div class="search-result-price">${p.price}</div>
              </div>
            </div>
          `).join('');
        } else {
          searchResults.innerHTML = '<div style="padding: 0.5rem; color: var(--muted); font-size: 0.85rem;">No products found.</div>';
        }
      }

      // Close search when clicking outside
      document.addEventListener('click', (e) => {
        if (searchContainer && !searchContainer.contains(e.target)) {
          if (searchDropdown && searchDropdown.classList.contains("show")) {
            searchDropdown.classList.remove("show");
          }
        }
      });

      /* ─── QUICK VIEW MODAL ─── */
      const quickViewOverlay = document.getElementById("quickViewOverlay");
      const quickViewModal = document.getElementById("quickViewModal");

      window.openQuickView = function(productName) {
        const p = products.find(x => x.name === productName);
        if(!p || !quickViewModal || !quickViewOverlay) return;
        
        const modalEmoji = document.getElementById("modalEmoji");
        const modalBadge = document.getElementById("modalBadge");
        const modalBrand = document.getElementById("modalBrand");
        const modalName = document.getElementById("modalName");
        const modalSpec = document.getElementById("modalSpec");
        const modalPrice = document.getElementById("modalPrice");
        const modalOldPrice = document.getElementById("modalOldPrice");

        if(modalEmoji) modalEmoji.textContent = p.emoji;
        if(modalBadge) modalBadge.textContent = p.badge;
        if(modalBrand) modalBrand.textContent = p.brand;
        if(modalName) modalName.textContent = p.name;
        if(modalSpec) modalSpec.textContent = p.spec;
        if(modalPrice) modalPrice.textContent = p.price;
        if(modalOldPrice) modalOldPrice.textContent = p.old ? p.old : "";

        quickViewOverlay.classList.add("show");
        quickViewModal.classList.add("show");
      }

      window.closeQuickView = function() {
        if(quickViewOverlay) quickViewOverlay.classList.remove("show");
        if(quickViewModal) quickViewModal.classList.remove("show");
      }

      window.enquireProduct = function() {
        window.closeQuickView();
        window.showToast("📩", "Redirecting to contact...");
        const target = document.getElementById('contact');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }

      /* ─── FAQ ─── */
      window.toggleFaq = function(el) {
        const item = el.closest(".faq-item");
        if(item) item.classList.toggle("active");
      }

      /* ─── SCROLL TO TOP ─── */
      const backToTopBtn = document.getElementById("backToTop");
      window.addEventListener("scroll", () => {
        if(backToTopBtn) {
          if (window.scrollY > 500) {
            backToTopBtn.classList.add("show");
          } else {
            backToTopBtn.classList.remove("show");
          }
        }
      });
      window.scrollToTop = function() {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      /* ─── SPLASH SCREEN ─── */
      window.addEventListener('load', () => {
        setTimeout(() => {
          const splash = document.getElementById('splash-screen');
          if (splash) splash.classList.add('hidden');
        }, 2000);
      });

      /* ─── LIGHT / DARK MODE ─── */
      (function initTheme() {
        const saved = localStorage.getItem('nt-theme') || 'dark';
        document.documentElement.setAttribute('data-theme', saved);
        const btn = document.getElementById('themeToggleBtn');
        if (btn) btn.textContent = saved === 'dark' ? '🌙' : '☀️';
      })();

      window.toggleTheme = function() {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('nt-theme', next);
        const btn = document.getElementById('themeToggleBtn');
        if (btn) btn.textContent = next === 'dark' ? '🌙' : '☀️';
      };

      /* ─── NEW / REFURBISHED FILTER ─── */
      // Extend products with condition field
      products.forEach((p, i) => {
        // Mark last 3 as refurbished for demo
        p.condition = i >= products.length - 3 ? 'refurbished' : 'new';
      });

      // Override filterTab to support new/refurbished
      window.filterTab = function(btn, filter) {
        document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
        btn.classList.add("active");
        activeFilter = filter;
        renderProducts(filter);
      };

      function renderProducts(filter) {
        const grid = document.getElementById("productsGrid");
        let filtered = products;
        if (filter === 'new') {
          filtered = products.filter(p => p.condition === 'new');
        } else if (filter === 'refurbished') {
          filtered = products.filter(p => p.condition === 'refurbished');
        } else if (filter !== 'all') {
          filtered = products.filter(p => p.cat === filter);
        }

        grid.innerHTML = filtered.map((p, i) => {
          const inCompare = compareListNT.some(c => c.name === p.name);
          const condBadge = p.condition === 'refurbished' ? '<span class="refurb-badge">♻️ Refurb</span>' : '';
          return `
            <div class="prod-card reveal reveal-delay-${(i % 4) + 1}" style="--i:${i}">
              <div class="prod-img" onclick="openQuickView('${p.name}')" style="cursor: pointer;" title="Quick View">
                <span class="${p.badge === 'Hot' ? 'prod-badge hot' : p.badge === 'Sale' ? 'prod-badge sale' : 'prod-badge'}">${p.badge}</span>
                ${condBadge}
                <span style="position:relative;z-index:1">${p.emoji}</span>
              </div>
              <div class="prod-body">
                <div class="prod-brand">${p.brand}</div>
                <div class="prod-name">${p.name}</div>
                <div class="prod-spec">${p.spec}</div>
                <div class="prod-footer">
                  <div class="prod-price">${p.price}${p.old ? `<span class="old">${p.old}</span>` : ''}</div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap">
                    <button class="prod-btn" onclick="showToast('🛒','${p.name} — Visit our store!')">Enquire</button>
                    <button class="compare-nt-btn ${inCompare ? 'compare-nt-active' : ''}"
                            onclick="toggleCompareNT('${p.name.replace(/'/g, "\\'")}')"
                            title="Compare">
                      ${inCompare ? '✓' : '+'}
                    </button>
                  </div>
                </div>
              </div>
            </div>`;
        }).join('');

        document.querySelectorAll(".reveal").forEach(el => {
          if (!el.classList.contains("visible")) observer.observe(el);
        });
      }

      // Re-render immediately to apply new/refurb condition fields
      renderProducts('all');

      /* ─── COMPARE FEATURE ─── */
      // compareListNT is declared near the top of the file

      window.toggleCompareNT = function(productName) {
        const p = products.find(x => x.name === productName);
        if (!p) return;
        const idx = compareListNT.findIndex(c => c.name === p.name);
        if (idx !== -1) {
          compareListNT.splice(idx, 1);
        } else {
          if (compareListNT.length >= 2) {
            showToast('⚠️', 'Only 2 products can be compared. Remove one first.');
            return;
          }
          compareListNT.push(p);
        }
        updateCompareTrayNT();
        renderProducts(activeFilter || 'all');
      };

      function updateCompareTrayNT() {
        const tray = document.getElementById('compareTray');
        const slots = document.getElementById('compareSlots');
        const countEl = document.getElementById('compareCount');
        const btn = document.getElementById('compareBtn');
        if (!tray) return;

        countEl.textContent = compareListNT.length;
        tray.style.display = compareListNT.length > 0 ? 'flex' : 'none';
        btn.disabled = compareListNT.length < 2;

        slots.innerHTML = compareListNT.map(p => `
          <div class="compare-slot">
            <span>${p.emoji} ${p.name}</span>
            <button onclick="toggleCompareNT('${p.name.replace(/'/g, "\\'")}')" title="Remove">×</button>
          </div>
        `).join('');
      }

      window.showCompare = function() {
        if (compareListNT.length < 2) return;
        const [a, b] = compareListNT;

        const col = p => `
          <div class="compare-col">
            <div class="compare-emoji-lg">${p.emoji}</div>
            <div class="compare-brand-sm">${p.brand}</div>
            <div class="compare-name-lg">${p.name}</div>
            <div class="compare-row"><label>Price</label><span class="price-cyan">${p.price}</span></div>
            ${p.old ? `<div class="compare-row"><label>Was</label><span style="text-decoration:line-through;color:var(--muted)">${p.old}</span></div>` : ''}
            <div class="compare-row"><label>Category</label><span>${p.cat}</span></div>
            <div class="compare-row"><label>Specs</label><span style="font-size:0.75rem">${p.spec}</span></div>
            <div class="compare-row"><label>Condition</label><span>${p.condition === 'refurbished' ? '♻️ Refurb' : '🆕 New'}</span></div>
          </div>`;

        document.getElementById('compareTable').innerHTML = col(a) + col(b);
        document.getElementById('compareOverlay').style.display = 'block';
        document.getElementById('compareModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
      };

      window.closeCompare = function() {
        document.getElementById('compareOverlay').style.display = 'none';
        document.getElementById('compareModal').style.display = 'none';
        document.body.style.overflow = '';
      };

      window.clearCompare = function() {
        compareListNT = [];
        updateCompareTrayNT();
        renderProducts(activeFilter || 'all');
      };

      /* ─── FORM SUBMISSION ─── */
      window.handleFormSubmit = function(e) {
        e.preventDefault();
        const form = e.target;
        const name = form.querySelector('[name="name"]')?.value || 'Customer';
        showToast('📩', `Thank you, ${name}! We'll contact you soon.`);
        form.reset();
      };
