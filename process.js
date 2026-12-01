/*
 * "How I work" interactive pipeline.
 * Each step is illustrated with a simplified snippet from the logistics delivery project.
 * Code lines use tiny markup: [k]keyword[/k] [s]string[/s] [c]comment[/c] [n]number[/n] [f]function[/f]
 */
const PROCESS_STEPS = [
    {
        title: "Frame",
        icon: "fa-solid fa-crosshairs",
        caption: "One question, one KPI",
        color: "amber",
        headline: "Lock the question before touching the data",
        text: "Every analysis starts from one decision it must support. The KPI is written down (numerator, denominator, grain) so nobody argues about the number later.",
        checks: [
            "One decision the analysis must support",
            "KPI numerator, denominator and grain agreed",
            "Supporting questions mapped to dashboard pages"
        ],
        metric: { value: "1 → 6", label: "business question → supporting questions" },
        file: "kpi_spec.yml",
        code: [
            "[c]# the one question[/c]",
            "[k]question[/k]: [s]\"Where do delays come from, and where do we act first?\"[/s]",
            "",
            "[k]kpi[/k]:",
            "  [k]name[/k]: [s]Delay Rate[/s]",
            "  [k]numerator[/k]: [s]bookings where actual_eta > planned_eta[/s]",
            "  [k]denominator[/k]: [s]eligible bookings (valid planned and actual ETA)[/s]",
            "  [k]grain[/k]: [s]1 row = 1 booking[/s]",
            "",
            "[k]supporting_questions[/k]: [n]6[/n]  [c]# planning, customers, carriers, mix, impact[/c]"
        ],
        output: ["✓ question locked · KPI definition signed off"]
    },
    {
        title: "Audit & clean",
        icon: "fa-solid fa-broom",
        caption: "Trust the rows",
        color: "amber",
        headline: "Trust the rows before trusting the charts",
        text: "Fix the grain, surface hidden nulls, normalise spellings, and flag broken timelines instead of deleting them. The audit trail is part of the deliverable.",
        checks: [
            "Grain fixed: 1 row = 1 booking",
            "Hidden \"NULL\" strings and misspelt locations normalised",
            "Invalid timelines flagged, never silently dropped"
        ],
        metric: { value: "99.1%", label: "of bookings KPI-eligible after the audit" },
        file: "data_cleaning.py",
        code: [
            "df = df.[f]replace[/f]([s]\"NULL\"[/s], np.nan)",
            "df = df.[f]drop_duplicates[/f]([s]\"booking_id\"[/s])          [c]# 3,585 rows → 3,582[/c]",
            "df[[s]\"origin\"[/s]] = df.origin.[f]map[/f](normalise_location)  [c]# 152 → 124 origins[/c]",
            "",
            "df[[s]\"flag_invalid\"[/s]] = (df.actual_eta [k]<[/k] df.booking_date) [k]|[/k] (df.year [k]==[/k] [n]1899[/n])",
            "eligible = df[df.planned_eta.[f]notna[/f]() [k]&[/k] df.actual_eta.[f]notna[/f]()]"
        ],
        output: ["✓ 3,548 of 3,582 bookings eligible (99.1%)", "⚑ invalid timelines kept with a flag"]
    },
    {
        title: "Model",
        icon: "fa-solid fa-diagram-project",
        caption: "One definition per number",
        color: "green",
        headline: "Model it so every number has one definition",
        text: "A star schema with measures that keep network baselines stable under any slicer. The same logic lives in SQL views when the BI tool is Metabase instead of Power BI.",
        checks: [
            "Star schema: 1 fact table, 5 dimensions",
            "Many-to-one, single-direction relationships",
            "Baselines that don't move when users filter"
        ],
        metric: { value: "1 + 5", label: "fact + dimension tables" },
        file: "measures.dax",
        code: [
            "[c]// fact_delivery_trip + dim_date, customer, supplier, route, vehicle[/c]",
            "[f]Delay Rate[/f] =",
            "    [k]DIVIDE[/k] ( [Delayed Bookings], [Eligible Bookings] )",
            "",
            "[f]Network Delay Rate[/f] =",
            "    [k]CALCULATE[/k] ( [Delay Rate], [k]REMOVEFILTERS[/k] ( dim_customer ) )"
        ],
        output: ["✓ model validated: every visual reconciles to the fact table"]
    },
    {
        title: "Analyse",
        icon: "fa-solid fa-magnifying-glass-chart",
        caption: "Fair comparisons",
        color: "green",
        headline: "Compare fairly, then find the real cause",
        text: "Raw rates mislead. Adjust for trip difficulty and customer mix, test the obvious explanation against the data, and back every insight with evidence.",
        checks: [
            "ETA feasibility: allowed time vs distance ÷ 250 km/day",
            "Carrier Performance Index instead of raw delay rate",
            "Mix-adjusted trends so improvements are real"
        ],
        metric: { value: "88.5% vs 29.2%", label: "late rate with infeasible vs feasible ETA" },
        file: "eda.ipynb",
        code: [
            "min_hours = df.distance_km [k]/[/k] [n]250[/n] [k]*[/k] [n]24[/n]",
            "df[[s]\"eta_feasible\"[/s]] = df.allowed_hours [k]>=[/k] min_hours",
            "",
            "df.[f]groupby[/f]([s]\"eta_feasible\"[/s]).is_delayed.[f]mean[/f]()"
        ],
        output: ["eta_feasible", "False    0.885", "True     0.292", "✓ 74.3% of long-haul ETAs are physically impossible"]
    },
    {
        title: "Decide",
        icon: "fa-solid fa-bullseye",
        caption: "Size it, assign it",
        color: "blue",
        headline: "Turn the insight into a decision with an owner",
        text: "Size each lever in trips and percentage points, let managers simulate it themselves, and hand over an action plan with owners and KPIs to track.",
        checks: [
            "What-if simulator for any target group",
            "Scenarios compared side by side",
            "Action plan: owner, deadline, KPI"
        ],
        metric: { value: "-10.1 pp", label: "delay rate from fixing the ETA rule" },
        file: "what_if.dax",
        code: [
            "[f]Projected Delay Rate[/f] =",
            "[k]VAR[/k] avoided = [Delayed In Group] [k]*[/k] 'Reduction %'[Value]",
            "[k]RETURN[/k]",
            "    [k]DIVIDE[/k] ( [Delayed Bookings] [k]-[/k] avoided, [Eligible Bookings] )"
        ],
        output: ["✓ Fix ETA rule: 61.6% → 51.4%  (≈ 359 fewer late trips)", "→ owner: Transport Planning · track: infeasible ETA share"]
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const stepsEl = document.getElementById("flow-steps");
    const panel = document.getElementById("flow-panel");
    const flow = document.querySelector(".flow");
    if (!stepsEl || !panel) return;

    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const hl = (line) => esc(line)
        .replace(/\[(k|s|c|n|f)\]/g, '<span class="tk-$1">')
        .replace(/\[\/(k|s|c|n|f)\]/g, "</span>");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const DURATION = 7000;

    stepsEl.innerHTML = PROCESS_STEPS.map((s, i) => `
        <button class="flow-step c-${s.color}" role="tab" data-i="${i}" aria-selected="false">
            <span class="fs-node"><i class="${s.icon}"></i><span class="fs-ring"></span></span>
            <span class="fs-num mono">0${i + 1}</span>
            <span class="fs-title">${esc(s.title)}</span>
            <span class="fs-cap">${esc(s.caption)}</span>
            <span class="fs-timer"><i></i></span>
        </button>`).join("");
    const buttons = [...stepsEl.querySelectorAll(".flow-step")];

    let current = -1, timer = null, autoplay = !reduceMotion, paused = false, started = false;

    const render = (i) => {
        const s = PROCESS_STEPS[i];
        panel.className = `flow-panel visible c-${s.color}`;
        panel.innerHTML = `
            <div class="fp-left">
                <p class="fp-kicker mono">STEP 0${i + 1} / 05 · ${esc(s.title.toUpperCase())}</p>
                <h3>${esc(s.headline)}</h3>
                <p class="fp-text">${esc(s.text)}</p>
                <ul class="fp-checks">${s.checks.map((c, j) => `<li style="--d:${j * 90}ms"><i class="fa-solid fa-check"></i>${esc(c)}</li>`).join("")}</ul>
                <div class="fp-metric">
                    <strong>${esc(s.metric.value)}</strong>
                    <span>${esc(s.metric.label)}</span>
                </div>
            </div>
            <div class="fp-right">
                <div class="code-win">
                    <div class="code-bar">
                        <span class="dots"><i></i><i></i><i></i></span>
                        <span class="mono">${esc(s.file)}</span>
                        <span class="mono muted">logistics-delivery-performance-analysis</span>
                    </div>
                    <pre class="code mono">${s.code.map((l, j) => `<span class="ln" style="--d:${j * 70}ms"><em>${j + 1}</em>${hl(l) || " "}</span>`).join("")}</pre>
                    <div class="code-out mono">
                        <span class="out-label">output</span>
                        ${s.output.map((o, j) => `<span class="ol" style="--d:${(s.code.length + j) * 70 + 150}ms">${esc(o).replace(/^([✓⚑→])/, '<span class="mark">$1</span>')}</span>`).join("")}
                    </div>
                </div>
                <p class="fp-note">Simplified from the project code.</p>
            </div>`;
    };

    const select = (i, fromUser = false) => {
        if (fromUser) autoplay = false;
        current = i;
        buttons.forEach((b, j) => {
            b.classList.toggle("active", j === i);
            b.classList.toggle("done", j < i);
            b.setAttribute("aria-selected", String(j === i));
            b.classList.remove("timing");
        });
        flow.style.setProperty("--progress", `${(i / (PROCESS_STEPS.length - 1)) * 100}%`);
        render(i);
        clearTimeout(timer);
        if (autoplay) {
            void buttons[i].offsetWidth; // restart timer animation
            buttons[i].classList.add("timing");
            buttons[i].style.setProperty("--dur", `${DURATION}ms`);
            timer = setTimeout(tick, DURATION);
        }
        flow.classList.toggle("autoplay", autoplay);
    };
    const tick = () => { if (!paused && autoplay) select((current + 1) % PROCESS_STEPS.length); };

    buttons.forEach((b) => b.addEventListener("click", () => select(+b.dataset.i, true)));
    stepsEl.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const next = (current + (e.key === "ArrowRight" ? 1 : -1) + PROCESS_STEPS.length) % PROCESS_STEPS.length;
        select(next, true);
        buttons[next].focus();
    });

    // pause autoplay while the visitor is reading the panel
    [panel, stepsEl].forEach((el) => {
        el.addEventListener("mouseenter", () => { paused = true; flow.classList.add("paused"); });
        el.addEventListener("mouseleave", () => {
            paused = false; flow.classList.remove("paused");
            if (autoplay) { clearTimeout(timer); timer = setTimeout(tick, 2500); }
        });
    });

    // start when the section scrolls into view
    select(0);
    clearTimeout(timer);
    const io = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !started) {
            started = true;
            select(0);
            io.disconnect();
        }
    }, { threshold: 0.35 });
    io.observe(flow);
});
