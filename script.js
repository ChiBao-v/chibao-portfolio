document.addEventListener("DOMContentLoaded", () => {
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const rawBase = (repo) => `https://raw.githubusercontent.com/${GH_USER}/${repo}/HEAD/`;
    const blobBase = (repo) => `https://github.com/${GH_USER}/${repo}/blob/HEAD/`;
    const repoUrl = (repo) => `https://github.com/${GH_USER}/${repo}`;

    /* ================= THEME ================= */
    const root = document.documentElement;
    const themeBtn = $(".theme-btn");
    const syncThemeIcon = () => {
        const dark = root.getAttribute("data-theme") !== "light";
        themeBtn.innerHTML = `<i class="fa-solid ${dark ? "fa-sun" : "fa-moon"}"></i>`;
    };
    syncThemeIcon();
    themeBtn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("theme", next); } catch (e) {}
        syncThemeIcon();
    });

    /* ================= NAV: scroll state, progress, active link ================= */
    const navbar = $(".navbar");
    const progress = $(".scroll-progress");
    const onScroll = () => {
        navbar.classList.toggle("scrolled", window.scrollY > 20);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const navAnchors = $$(".nav-links a[href^='#']");
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => sectionObserver.observe(s));

    /* ================= MOBILE MENU ================= */
    const menuToggle = $(".menu-toggle");
    const navLinks = $(".nav-links");
    const setMenu = (open) => {
        navLinks.classList.toggle("open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.innerHTML = `<i class="fa-solid ${open ? "fa-xmark" : "fa-bars"}"></i>`;
    };
    menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
    navAnchors.forEach((a) => a.addEventListener("click", () => setMenu(false)));

    /* ================= ROLE ROTATOR (typing) ================= */
    const roles = ["Data Analyst", "Analytics Engineer", "ML Practitioner", "Supply-chain nerd", "Fintech-curious builder"];
    const roleEl = $("#role-text");
    if (roleEl && !reduceMotion) {
        let ri = 0, ci = roles[0].length, deleting = true;
        const tick = () => {
            const word = roles[ri];
            ci += deleting ? -1 : 1;
            roleEl.textContent = word.slice(0, ci);
            let delay = deleting ? 35 : 70;
            if (!deleting && ci === word.length) { deleting = true; delay = 1600; }
            else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 300; }
            setTimeout(tick, delay);
        };
        setTimeout(tick, 1800);
    }

    /* ================= TICKER: duplicate for a seamless loop ================= */
    const track = $(".ticker-track");
    if (track) track.innerHTML += track.innerHTML;

    /* ================= HERO DASH: count-up + bars ================= */
    const dash = $(".hero-dash");
    const countUp = (el) => {
        const target = parseFloat(el.dataset.count);
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        if (reduceMotion) { el.textContent = target.toFixed(decimals); return; }
        const start = performance.now(), dur = 1400;
        const step = (now) => {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = (target * eased).toFixed(decimals);
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };
    setTimeout(() => {
        dash.classList.add("animated");
        $$("[data-count]", dash).forEach(countUp);
    }, 350);

    /* ================= PROJECTS: render ================= */
    const matches = (p, f) => f === "all" || p.domains.includes(f) || p.roles.includes(f);
    const grid = $("#project-grid");

    const artHTML = (p) => {
        if (typeof ART !== "undefined" && ART[p.id]) {
            return `<div class="pcard-art drawn" aria-hidden="true"><span class="art-orb o1"></span>${ART[p.id]()}</div>`;
        }
        const inner = p.cover
            ? `<img src="${esc(p.cover)}" alt="${esc(p.title)} preview" loading="lazy">`
            : `<div class="mini-arch">
                   <div><i class="fa-solid fa-database"></i><b>Data</b><small>DVC · Feast · Redis</small></div>
                   <span class="arrow"></span>
                   <div><i class="fa-solid fa-flask"></i><b>Model</b><small>XGBoost · MLflow</small></div>
                   <span class="arrow"></span>
                   <div><i class="fa-solid fa-rocket"></i><b>Serving</b><small>FastAPI · Gradio</small></div>
               </div>`;
        return `
            <div class="pcard-art" aria-hidden="true">
                <span class="art-orb o1"></span><span class="art-orb o2"></span>
                <div class="pcard-window">
                    <div class="win-bar"><i></i><i></i><i></i><span>${esc(p.repo)}</span></div>
                    <div class="win-body">${inner}</div>
                </div>
            </div>`;
    };

    PROJECTS.forEach((p) => {
        const el = document.createElement("article");
        el.className = `project-card pcard theme-${p.theme || "slate"} reveal${p.featured ? " featured" : ""}`;
        el.dataset.id = p.id;
        el.tabIndex = 0;
        el.setAttribute("role", "button");
        el.setAttribute("aria-label", `Open case study: ${p.title}`);
        const shownStack = p.stack.slice(0, p.featured ? 6 : 4);
        const extra = p.stack.length - shownStack.length;
        el.innerHTML = `
            ${artHTML(p)}
            <div class="pcard-body">
                ${p.badge ? `<span class="pcard-badge">${p.featured ? '<i class="fa-solid fa-star"></i> ' : ""}${esc(p.badge)}</span>` : ""}
                <p class="pcard-kicker">${esc(p.kicker || p.domainLabel)}</p>
                <h3>${esc(p.title)}</h3>
                <p class="pcard-desc">${esc(p.featured ? p.problem : p.tagline)}</p>
                <div class="pcard-metrics">
                    ${p.metrics.slice(0, 3).map((m) => `<div><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`).join("")}
                </div>
                <div class="pcard-stack">
                    ${shownStack.map((s) => `<span>${esc(s)}</span>`).join("")}${extra > 0 ? `<span class="more">+${extra}</span>` : ""}
                </div>
                <span class="pcard-cta">Read the case study <i class="fa-solid fa-arrow-right"></i></span>
            </div>`;
        grid.appendChild(el);
    });

    /* ================= SKILLS: render icon grid ================= */
    const skillsGrid = $("#skills-grid");
    if (skillsGrid && typeof SKILLS !== "undefined") {
        skillsGrid.innerHTML = SKILLS.map((g) => `
            <div class="skill-group reveal">
                <h4><i class="${esc(g.fa)}"></i> ${esc(g.group)}</h4>
                <div class="skill-icons">
                    ${g.items.map((it) => `
                        <div class="skill-item">
                            <span class="skill-tile">${it.icon
                                ? `<img src="images/icons/${esc(it.icon)}.svg" alt="" loading="lazy">`
                                : it.glyph ? `<b>${esc(it.glyph)}</b>` : `<i class="${esc(it.fa)}"></i>`}</span>
                            <span class="skill-name">${esc(it.name)}</span>
                        </div>`).join("")}
                </div>
            </div>`).join("");
    }

    $$(".project-card").forEach((el) => {
        el.addEventListener("click", () => openProject(el.dataset.id));
        el.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProject(el.dataset.id); }
        });
    });

    /* ================= FILTERS ================= */
    const filters = $$(".filter");
    const applyFilter = (f) => {
        filters.forEach((b) => b.classList.toggle("active", b.dataset.filter === f));
        $$(".project-card").forEach((el) => {
            const p = PROJECTS.find((x) => x.id === el.dataset.id);
            el.classList.toggle("hide", !matches(p, f));
        });
    };
    filters.forEach((b) => b.addEventListener("click", () => applyFilter(b.dataset.filter)));
    $$("[data-filter-jump]").forEach((b) => b.addEventListener("click", () => {
        applyFilter(b.dataset.filterJump);
        $("#projects").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }));

    /* ================= MODAL ================= */
    const modal = $("#project-modal");
    const paneCase = $("#pane-case");
    const paneGallery = $("#pane-gallery");
    const paneReadme = $("#pane-readme");
    const tabs = $$(".mtab", modal);
    const readmeCache = new Map();
    let current = null;
    let lastFocus = null;

    const resolveRepoPath = (repo, src) => (/^https?:\/\//.test(src) ? src : rawBase(repo) + src.replace(/^\.?\//, ""));

    const setTab = (name) => {
        tabs.forEach((t) => {
            const on = t.dataset.tab === name;
            t.classList.toggle("active", on);
            t.setAttribute("aria-selected", String(on));
        });
        $$(".mpane", modal).forEach((pane) => pane.classList.toggle("active", pane.dataset.pane === name));
        $(".modal-body", modal).scrollTop = 0;
        if (name === "readme") loadReadme(current);
    };
    tabs.forEach((t) => t.addEventListener("click", () => setTab(t.dataset.tab)));

    const renderCase = (p) => {
        const heroImg = p.cover ? `<img class="cs-hero-img" src="${esc(p.cover)}" alt="${esc(p.title)}" data-zoom data-caption="${esc(p.title)}">` : "";
        paneCase.innerHTML = `
            ${heroImg}
            <p class="cs-tagline">${esc(p.tagline)}</p>
            <div class="cs-metrics">
                ${p.metrics.map((m) => `<div class="cs-metric"><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`).join("")}
            </div>
            <div class="cs-block">
                <h3><i class="fa-solid fa-circle-question"></i> The problem</h3>
                <p>${esc(p.problem)}</p>
            </div>
            <div class="cs-block">
                <h3><i class="fa-solid fa-route"></i> Approach</h3>
                <ol class="cs-steps">${p.approach.map((a) => `<li>${esc(a)}</li>`).join("")}</ol>
            </div>
            ${p.insights.length ? `
            <div class="cs-block">
                <h3><i class="fa-solid fa-lightbulb"></i> Key insights</h3>
                <ul class="cs-insights">${p.insights.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
            </div>` : ""}
            ${p.impact ? `
            <div class="cs-block">
                <h3><i class="fa-solid fa-bullseye"></i> Impact</h3>
                <div class="cs-impact"><i class="fa-solid fa-arrow-trend-down"></i><p>${esc(p.impact)}</p></div>
            </div>` : ""}
            <div class="cs-block">
                <h3><i class="fa-solid fa-toolbox"></i> Stack</h3>
                <div class="chips lg cs-stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
            </div>`;
    };

    const renderGallery = (p) => {
        const tab = tabs.find((t) => t.dataset.tab === "gallery");
        tab.hidden = !p.gallery.length;
        paneGallery.innerHTML = p.gallery.length
            ? `<div class="gallery">${p.gallery.map((g) => {
                const src = resolveRepoPath(p.repo, g.src);
                return `<figure data-zoom data-src="${esc(src)}" data-caption="${esc(g.caption)}">
                            <img src="${esc(src)}" alt="${esc(g.caption)}" loading="lazy">
                            <figcaption>${esc(g.caption)}</figcaption>
                        </figure>`;
            }).join("")}</div>`
            : "";
    };

    async function loadReadme(p) {
        if (!p) return;
        if (readmeCache.has(p.id)) { paneReadme.innerHTML = readmeCache.get(p.id); return; }
        paneReadme.innerHTML = `<div class="loader">Fetching README.md from github.com/${esc(GH_USER)}/${esc(p.repo)} …</div>`;
        try {
            const res = await fetch(rawBase(p.repo) + "README.md");
            if (!res.ok) throw new Error(res.status);
            const md = await res.text();
            if (typeof marked === "undefined" || typeof DOMPurify === "undefined") throw new Error("renderer not loaded");
            const html = DOMPurify.sanitize(marked.parse(md, { gfm: true }));
            const wrap = document.createElement("div");
            wrap.className = "markdown";
            wrap.innerHTML = html;

            // Fix relative image & link paths so they resolve against the repo
            wrap.querySelectorAll("img").forEach((img) => {
                const src = img.getAttribute("src") || "";
                if (!/^(https?:|data:)/.test(src)) img.src = rawBase(p.repo) + src.replace(/^\.?\//, "");
                img.loading = "lazy";
                if (!/shields\.io/.test(img.src)) { img.dataset.zoom = ""; img.dataset.src = img.src; img.dataset.caption = img.alt || ""; img.style.cursor = "zoom-in"; }
            });
            wrap.querySelectorAll("a[href]").forEach((a) => {
                const href = a.getAttribute("href");
                if (href.startsWith("#")) a.href = repoUrl(p.repo) + "#readme";
                else if (!/^(https?:|mailto:)/.test(href)) a.href = blobBase(p.repo) + href.replace(/^\.?\//, "");
                a.target = "_blank";
                a.rel = "noopener";
            });

            const out = `<div class="readme-meta"><span><i class="fa-brands fa-github"></i> ${esc(p.repo)}/README.md · live</span>
                <a href="${repoUrl(p.repo)}" target="_blank" rel="noopener">Open on GitHub ↗</a></div>${wrap.outerHTML}`;
            readmeCache.set(p.id, out);
            if (current && current.id === p.id) paneReadme.innerHTML = out;
        } catch (err) {
            paneReadme.innerHTML = `<div class="readme-meta"><span>Couldn't load the README right now.</span>
                <a href="${repoUrl(p.repo)}" target="_blank" rel="noopener">View it on GitHub ↗</a></div>`;
        }
    }

    const neighbours = (p) => {
        const i = PROJECTS.findIndex((x) => x.id === p.id);
        return { prev: PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length], next: PROJECTS[(i + 1) % PROJECTS.length] };
    };
    const prevBtn = $("#modal-prev");
    const nextBtn = $("#modal-next");
    prevBtn.addEventListener("click", () => openProject(neighbours(current).prev.id));
    nextBtn.addEventListener("click", () => openProject(neighbours(current).next.id));

    function openProject(id, { updateHash = true } = {}) {
        const p = PROJECTS.find((x) => x.id === id);
        if (!p) return;
        if (!modal.classList.contains("open")) lastFocus = document.activeElement;
        current = p;
        $("#modal-title").textContent = p.title;
        $("#modal-domain").textContent = `${p.domainLabel} · ${p.roles.map((r) => ROLE_LABELS[r]).join(" / ")}`;
        $("#modal-github").href = repoUrl(p.repo);
        renderCase(p);
        renderGallery(p);
        paneReadme.innerHTML = "";
        const { prev, next } = neighbours(p);
        $("span", prevBtn).textContent = prev.title;
        $("span", nextBtn).textContent = next.title;
        setTab("case");

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
        if (updateHash) history.replaceState(null, "", `#project/${p.id}`);
        setTimeout(() => $("[data-close].icon-btn", modal).focus(), 50);
    }

    function closeProject() {
        if (!modal.classList.contains("open")) return;
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");
        history.replaceState(null, "", location.pathname + location.search);
        current = null;
        if (lastFocus) lastFocus.focus({ preventScroll: true });
    }
    $$("[data-close]", modal).forEach((el) => el.addEventListener("click", closeProject));

    // simple focus trap
    modal.addEventListener("keydown", (e) => {
        if (e.key !== "Tab") return;
        const f = $$("a[href], button:not([hidden]), [tabindex]:not([tabindex='-1'])", $(".modal-panel", modal)).filter((x) => x.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    /* ================= LIGHTBOX ================= */
    const lightbox = $("#lightbox");
    const lbImg = $("img", lightbox);
    const lbCap = $(".lb-caption", lightbox);
    modal.addEventListener("click", (e) => {
        const z = e.target.closest("[data-zoom]");
        if (!z) return;
        lbImg.src = z.dataset.src || z.getAttribute("src");
        lbImg.alt = z.dataset.caption || "";
        lbCap.textContent = z.dataset.caption || "";
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
    });
    const closeLightbox = () => { lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden", "true"); };
    lightbox.addEventListener("click", closeLightbox);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            if (lightbox.classList.contains("open")) closeLightbox();
            else closeProject();
        }
        if (modal.classList.contains("open") && !lightbox.classList.contains("open") && !/input|textarea/i.test(document.activeElement.tagName)) {
            if (e.key === "ArrowRight") nextBtn.click();
            if (e.key === "ArrowLeft") prevBtn.click();
        }
    });

    /* ================= DEEP LINKS: #project/<id> ================= */
    const routeFromHash = () => {
        const m = location.hash.match(/^#project\/([\w-]+)/);
        if (m) openProject(m[1], { updateHash: false });
    };
    window.addEventListener("hashchange", routeFromHash);
    routeFromHash();

    /* ================= REVEAL ON SCROLL ================= */
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    $$(".reveal").forEach((el, i) => {
        el.style.transitionDelay = `${(i % 3) * 80}ms`;
        revealObserver.observe(el);
    });

    /* ================= CONTACT FORM (AJAX) ================= */
    const form = $(".contact-form");
    const status = $(".form-status", form);
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = $("button[type=submit]", form);
        btn.disabled = true;
        status.className = "form-status";
        status.textContent = "Sending…";
        try {
            const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
            if (!res.ok) throw new Error();
            form.reset();
            status.classList.add("ok");
            status.textContent = "Thanks! I'll get back to you soon.";
        } catch (err) {
            status.classList.add("err");
            status.textContent = "Something went wrong. Please email me directly.";
        } finally {
            btn.disabled = false;
        }
    });
});
