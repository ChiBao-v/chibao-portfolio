/*
 * Hand-built SVG illustrations for project cards.
 * Each is drawn on a 400×210 canvas in white tints so it sits on the card's theme gradient.
 * Numbers come from the project results (see projects.js); keep them in sync if results change.
 */
const ART = (() => {
    const W = "#ffffff";
    const font = `font-family="Inter, system-ui, sans-serif"`;
    const mono = `font-family="JetBrains Mono, monospace"`;
    const svg = (body) =>
        `<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid meet">${body}</svg>`;
    const legend = (x, y, items) =>
        items.map((it, i) => `
            <g transform="translate(${x} ${y + i * 20})">
                ${it.dash
                    ? `<line x1="0" y1="5" x2="12" y2="5" stroke="${W}" stroke-width="2" stroke-dasharray="3 2"/>`
                    : `<rect width="12" height="10" rx="2.5" fill="${W}" fill-opacity="${it.o}"/>`}
                <text x="19" y="9" font-size="10" fill="${W}" fill-opacity=".92" ${font}>${it.t}</text>
            </g>`).join("");

    /* ---------- Logistics: delay rate by what-if scenario ---------- */
    const logistics = () => {
        const data = [["Current", 61.6], ["Top 10\nroutes", 58.5], ["Top 5\ncarriers", 57.7], ["Top 5\ncustomers", 51.9], ["Fix ETA\nrule", 51.4]];
        const base = 168, k = 2.05, bw = 30, gap = 14, x0 = 26;
        const bars = data.map(([label, v], i) => {
            const x = x0 + i * (bw + gap), h = v * k, best = i === data.length - 1, cur = i === 0;
            const lines = label.split("\n");
            return `
                <rect x="${x}" y="${base - h}" width="${bw}" height="${h}" rx="5"
                      fill="${W}" fill-opacity="${best ? 1 : cur ? 0.55 : 0.3}"/>
                <text x="${x + bw / 2}" y="${base - h + 15}" text-anchor="middle" font-size="9" font-weight="700"
                      fill="${best ? "#92400e" : W}" ${mono}>${v}</text>
                ${lines.map((l, j) => `<text x="${x + bw / 2}" y="${base + 13 + j * 10}" text-anchor="middle" font-size="8"
                      fill="${W}" fill-opacity=".85" ${font}>${l}</text>`).join("")}`;
        }).join("");
        const curY = base - 61.6 * k;
        return svg(`
            <line x1="18" y1="${base}" x2="240" y2="${base}" stroke="${W}" stroke-opacity=".5"/>
            ${bars}
            <line x1="18" y1="${curY}" x2="240" y2="${curY}" stroke="${W}" stroke-width="1.5" stroke-dasharray="4 3" stroke-opacity=".8"/>
            <text x="18" y="${curY - 6}" font-size="8.5" fill="${W}" ${mono}>baseline 61.6%</text>
            <g transform="translate(262 34)">
                <text font-size="10" font-weight="700" fill="${W}" ${font} letter-spacing=".6">DELAY RATE · WHAT-IF</text>
            </g>
            ${legend(262, 50, [{ t: "Current baseline", dash: true }, { t: "Scenario (-20% delays)", o: 0.3 }, { t: "Largest lever", o: 1 }])}
            <g transform="translate(262 122)">
                <rect width="118" height="46" rx="10" fill="${W}" fill-opacity=".16" stroke="${W}" stroke-opacity=".35"/>
                <text x="12" y="21" font-size="17" font-weight="700" fill="${W}" ${font}>-10.1 pp</text>
                <text x="12" y="36" font-size="8.5" fill="${W}" fill-opacity=".9" ${font}>≈ 359 fewer late trips</text>
            </g>`);
    };

    /* ---------- Churn: recall gauge + risk-tier matrix ---------- */
    const churn = () => {
        const cx = 100, cy = 150, r = 72, val = 0.76, old = 0.53;
        const pt = (f, rad = r) => {
            const a = Math.PI * (1 - f);
            return [cx + rad * Math.cos(a), cy - rad * Math.sin(a)];
        };
        const arc = (f) => { const [x, y] = pt(f); return `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`; };
        const [ox1, oy1] = pt(old, r - 14), [ox2, oy2] = pt(old, r + 14);
        // 8×5 customer matrix, risk tiers
        const tiers = "HHMLLMLLLL HMLLLHLLML LLMHLLLMLL MLLLHLLLLM LHLLLMLLHL".replace(/ /g, "");
        const dots = [...tiers].map((t, i) => {
            const x = 232 + (i % 10) * 15, y = 58 + Math.floor(i / 10) * 15;
            const o = t === "H" ? 1 : t === "M" ? 0.55 : 0.2;
            return `<circle cx="${x}" cy="${y}" r="5" fill="${W}" fill-opacity="${o}"/>`;
        }).join("");
        return svg(`
            <path d="${arc(1)}" fill="none" stroke="${W}" stroke-opacity=".22" stroke-width="16" stroke-linecap="round"/>
            <path d="${arc(val)}" fill="none" stroke="${W}" stroke-width="16" stroke-linecap="round"/>
            <line x1="${ox1.toFixed(1)}" y1="${oy1.toFixed(1)}" x2="${ox2.toFixed(1)}" y2="${oy2.toFixed(1)}" stroke="${W}" stroke-width="2" stroke-dasharray="3 2"/>
            <text x="${(ox2 - 26).toFixed(1)}" y="${(oy2 - 4).toFixed(1)}" font-size="8.5" fill="${W}" fill-opacity=".9" ${mono}>0.53</text>
            <text x="${cx}" y="${cy - 14}" text-anchor="middle" font-size="28" font-weight="700" fill="${W}" ${font}>0.76</text>
            <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="9" fill="${W}" fill-opacity=".9" ${font}>recall · threshold 0.3</text>
            <text x="232" y="38" font-size="10" font-weight="700" fill="${W}" ${font} letter-spacing=".6">CUSTOMER RISK TIERS</text>
            ${dots}
            ${legend(232, 142, [{ t: "High: call + offer", o: 1 }, { t: "Medium: nudge", o: 0.55 }, { t: "Low: monitor", o: 0.2 }])}`);
    };

    /* ---------- MLOps: data → model → serving over an infra layer ---------- */
    const mlops = () => {
        const node = (x, title, sub, icon) => `
            <g transform="translate(${x} 34)">
                <rect width="96" height="92" rx="14" fill="${W}" fill-opacity=".15" stroke="${W}" stroke-opacity=".45"/>
                <circle cx="48" cy="30" r="16" fill="${W}"/>
                ${icon}
                <text x="48" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="${W}" ${font}>${title}</text>
                <text x="48" y="79" text-anchor="middle" font-size="8" fill="${W}" fill-opacity=".85" ${mono}>${sub}</text>
            </g>`;
        const arrow = (x) => `<g transform="translate(${x} 80)"><line x1="0" y1="0" x2="22" y2="0" stroke="${W}" stroke-width="2"/><path d="M22 -5 L30 0 L22 5 Z" fill="${W}"/></g>`;
        const c = "#1e3a8a";
        const iconDb = `<g fill="none" stroke="${c}" stroke-width="2"><ellipse cx="48" cy="24" rx="8" ry="3"/><path d="M40 24 v11 c0 2 16 2 16 0 v-11"/><path d="M40 30 c0 2 16 2 16 0"/></g>`;
        const iconModel = `<g fill="none" stroke="${c}" stroke-width="2"><circle cx="42" cy="25" r="3"/><circle cx="54" cy="25" r="3"/><circle cx="48" cy="36" r="3"/><path d="M44 27 L47 34 M52 27 L49 34 M45 25 H51"/></g>`;
        const iconApi = `<g fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"><path d="M43 24 L38 30 L43 36"/><path d="M53 24 L58 30 L53 36"/><path d="M50 22 L46 38"/></g>`;
        const infra = ["Airflow", "Kafka", "PostgreSQL", "MinIO", "K8s"];
        return svg(`
            ${node(22, "Data", "DVC · Feast", iconDb)}
            ${arrow(124)}
            ${node(152, "Model", "XGBoost · MLflow", iconModel)}
            ${arrow(254)}
            ${node(282, "Serving", "FastAPI · Gradio", iconApi)}
            <g transform="translate(22 146)">
                <rect width="356" height="40" rx="12" fill="${W}" fill-opacity=".1" stroke="${W}" stroke-opacity=".35" stroke-dasharray="4 3"/>
                <text x="14" y="24" font-size="9" font-weight="700" fill="${W}" ${font} letter-spacing=".6">INFRA</text>
                ${infra.map((t, i) => `<g transform="translate(${62 + i * 58} 10)"><rect width="52" height="20" rx="10" fill="${W}" fill-opacity=".2"/><text x="26" y="13.5" text-anchor="middle" font-size="8.5" fill="${W}" ${mono}>${t}</text></g>`).join("")}
            </g>`);
    };

    /* ---------- HR: attrition donut + KPI tiles + performance trend ---------- */
    const hr = () => {
        const cx = 82, cy = 105, r = 52, C = 2 * Math.PI * r, f = 0.199;
        const trend = [52, 55, 53, 57, 56, 58, 57, 60, 59, 63, 66, 72];
        const tx = (i) => 205 + i * 15, ty = (v) => 188 - (v - 45) * 2.1;
        const path = trend.map((v, i) => `${i ? "L" : "M"} ${tx(i)} ${ty(v).toFixed(1)}`).join(" ");
        return svg(`
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${W}" stroke-opacity=".22" stroke-width="18"/>
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${W}" stroke-width="18"
                    stroke-dasharray="${(C * f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})" stroke-linecap="round"/>
            <text x="${cx}" y="${cy + 2}" text-anchor="middle" font-size="22" font-weight="700" fill="${W}" ${font}>19.9%</text>
            <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="9" fill="${W}" fill-opacity=".9" ${font}>attrition</text>
            <g transform="translate(176 22)">
                <rect width="96" height="46" rx="10" fill="${W}" fill-opacity=".16" stroke="${W}" stroke-opacity=".35"/>
                <text x="11" y="21" font-size="16" font-weight="700" fill="${W}" ${font}>100.1%</text>
                <text x="11" y="35" font-size="8" fill="${W}" fill-opacity=".9" ${font}>sales vs target</text>
            </g>
            <g transform="translate(282 22)">
                <rect width="96" height="46" rx="10" fill="${W}" fill-opacity=".16" stroke="${W}" stroke-opacity=".35"/>
                <text x="11" y="21" font-size="16" font-weight="700" fill="${W}" ${font}>10</text>
                <text x="11" y="35" font-size="8" fill="${W}" fill-opacity=".9" ${font}>business questions</text>
            </g>
            <text x="200" y="96" font-size="9" font-weight="700" fill="${W}" ${font} letter-spacing=".6">PERFORMANCE · JAN → DEC</text>
            <path d="${path} L ${tx(11)} 188 L ${tx(0)} 188 Z" fill="${W}" fill-opacity=".14"/>
            <path d="${path}" fill="none" stroke="${W}" stroke-width="2.5" stroke-linejoin="round"/>
            <circle cx="${tx(11)}" cy="${ty(72).toFixed(1)}" r="4.5" fill="${W}"/>
            <text x="${tx(11) - 6}" y="${ty(72) - 9}" text-anchor="end" font-size="8.5" fill="${W}" ${font}>Dec peak</text>`);
    };

    /* ---------- Video RAG: video → chunks → grounded answer ---------- */
    const videorag = () => {
        const chunk = (y, ts, w) => `
            <g transform="translate(150 ${y})">
                <rect width="96" height="30" rx="8" fill="${W}" fill-opacity=".18" stroke="${W}" stroke-opacity=".4"/>
                <text x="9" y="13" font-size="8" font-weight="700" fill="${W}" ${mono}>${ts}</text>
                <rect x="9" y="18" width="${w}" height="4" rx="2" fill="${W}" fill-opacity=".6"/>
            </g>`;
        return svg(`
            <g transform="translate(18 52)">
                <rect width="106" height="72" rx="12" fill="${W}" fill-opacity=".18" stroke="${W}" stroke-opacity=".5"/>
                <circle cx="53" cy="32" r="16" fill="${W}"/>
                <path d="M48 24 L61 32 L48 40 Z" fill="#9f1239"/>
                <rect x="10" y="60" width="86" height="3" rx="1.5" fill="${W}" fill-opacity=".35"/>
                <rect x="10" y="60" width="38" height="3" rx="1.5" fill="${W}"/>
            </g>
            <text x="71" y="146" text-anchor="middle" font-size="8.5" fill="${W}" fill-opacity=".9" ${font}>transcript</text>
            <path d="M128 88 H144" stroke="${W}" stroke-width="2"/><path d="M144 83 L150 88 L144 93 Z" fill="${W}"/>
            ${chunk(40, "02:14", 70)}${chunk(76, "07:51", 58)}${chunk(112, "12:03", 76)}
            <text x="198" y="160" text-anchor="middle" font-size="8.5" fill="${W}" fill-opacity=".9" ${font}>FAISS top-k chunks</text>
            <path d="M250 88 H266" stroke="${W}" stroke-width="2"/><path d="M266 83 L272 88 L266 93 Z" fill="${W}"/>
            <g transform="translate(276 36)">
                <path d="M0 12 a12 12 0 0 1 12 -12 h82 a12 12 0 0 1 12 12 v74 a12 12 0 0 1 -12 12 h-70 l-14 12 v-12 a12 12 0 0 1 -10 -12 Z" fill="${W}"/>
                <rect x="12" y="16" width="80" height="5" rx="2.5" fill="#9f1239" fill-opacity=".55"/>
                <rect x="12" y="28" width="66" height="5" rx="2.5" fill="#9f1239" fill-opacity=".35"/>
                <rect x="12" y="40" width="74" height="5" rx="2.5" fill="#9f1239" fill-opacity=".35"/>
                <rect x="12" y="58" width="40" height="15" rx="7.5" fill="#9f1239" fill-opacity=".15"/>
                <text x="32" y="68.5" text-anchor="middle" font-size="7.5" fill="#9f1239" ${mono}>07:51</text>
                <rect x="56" y="58" width="40" height="15" rx="7.5" fill="#9f1239" fill-opacity=".15"/>
                <text x="76" y="68.5" text-anchor="middle" font-size="7.5" fill="#9f1239" ${mono}>12:03</text>
            </g>
            <text x="329" y="166" text-anchor="middle" font-size="8.5" fill="${W}" fill-opacity=".9" ${font}>Gemini answer + sources</text>`);
    };

    /* ---------- Rice leaf: detection box + model benchmark ---------- */
    const rice = () => {
        const models = [["EfficientNet-B0", 95], ["MobileNetV3", 94], ["BasicCNN", 92]];
        return svg(`
            <g transform="translate(30 20)">
                <path d="M20 170 C 40 110, 90 40, 150 10 C 140 70, 100 140, 20 170 Z" fill="${W}" fill-opacity=".9"/>
                <path d="M20 170 C 60 120, 100 70, 150 10" fill="none" stroke="#134e4a" stroke-opacity=".35" stroke-width="2"/>
                <ellipse cx="92" cy="78" rx="9" ry="5" fill="#a16207" fill-opacity=".8" transform="rotate(-40 92 78)"/>
                <ellipse cx="104" cy="66" rx="5" ry="3" fill="#a16207" fill-opacity=".7" transform="rotate(-40 104 66)"/>
                <ellipse cx="80" cy="94" rx="4" ry="2.5" fill="#a16207" fill-opacity=".6" transform="rotate(-40 80 94)"/>
                <rect x="66" y="50" width="52" height="56" rx="4" fill="none" stroke="${W}" stroke-width="2" stroke-dasharray="5 3"/>
                <rect x="66" y="36" width="78" height="15" rx="4" fill="${W}"/>
                <text x="71" y="46.5" font-size="8" font-weight="700" fill="#134e4a" ${mono}>brown_spot .95</text>
            </g>
            <text x="222" y="44" font-size="10" font-weight="700" fill="${W}" ${font} letter-spacing=".6">TEST ACCURACY</text>
            ${models.map(([n, v], i) => {
                const y = 60 + i * 38, w = (v - 85) * 12;
                return `<text x="222" y="${y + 8}" font-size="9" fill="${W}" ${font}>${n}</text>
                        <rect x="222" y="${y + 14}" width="120" height="10" rx="5" fill="${W}" fill-opacity=".2"/>
                        <rect x="222" y="${y + 14}" width="${w}" height="10" rx="5" fill="${W}" fill-opacity="${i ? 0.6 : 1}"/>
                        <text x="378" y="${y + 23}" text-anchor="end" font-size="9" font-weight="700" fill="${W}" ${mono}>${v}%</text>`;
            }).join("")}
            <text x="222" y="186" font-size="8" fill="${W}" fill-opacity=".8" ${font}>YOLOv8 crop → CNN classifier · 4 classes</text>`);
    };

    /* ---------- Score input: role-based grade table ---------- */
    const score = () => {
        const rows = [[64, "8.5"], [52, "9.0"], [70, "7.5"], [46, "8.0"]];
        const roles = [["Teacher", "enter & edit"], ["Student", "view scores"], ["Admin", "accounts & roles"]];
        return svg(`
            <g transform="translate(22 26)">
                <rect width="210" height="160" rx="12" fill="${W}" fill-opacity=".95"/>
                <rect width="210" height="30" rx="12" fill="${W}"/>
                <text x="14" y="20" font-size="10" font-weight="700" fill="#1e293b" ${font}>Data Science · Midterm</text>
                <line x1="0" y1="30" x2="210" y2="30" stroke="#cbd5e1"/>
                ${rows.map(([w, s], i) => `
                    <g transform="translate(14 ${44 + i * 28})">
                        <circle cx="7" cy="6" r="7" fill="#64748b" fill-opacity=".25"/>
                        <rect x="22" y="3" width="${w}" height="6" rx="3" fill="#64748b" fill-opacity=".45"/>
                        <rect x="140" y="-3" width="42" height="18" rx="9" fill="#334155" fill-opacity="${i === 1 ? 1 : 0.12}"/>
                        <text x="161" y="9.5" text-anchor="middle" font-size="9" font-weight="700" fill="${i === 1 ? "#fff" : "#334155"}" ${mono}>${s}</text>
                    </g>`).join("")}
            </g>
            ${roles.map(([r, d], i) => `
                <g transform="translate(250 ${30 + i * 52})">
                    <rect width="130" height="42" rx="11" fill="${W}" fill-opacity=".16" stroke="${W}" stroke-opacity=".4"/>
                    <circle cx="20" cy="21" r="10" fill="${W}"/>
                    <text x="38" y="18" font-size="10" font-weight="700" fill="${W}" ${font}>${r}</text>
                    <text x="38" y="31" font-size="8" fill="${W}" fill-opacity=".85" ${font}>${d}</text>
                </g>`).join("")}`);
    };

    return { logistics, churn, mlops, hr, videorag, rice, score };
})();
