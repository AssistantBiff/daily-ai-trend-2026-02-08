const generateBtn = document.getElementById("generateBtn");
const exportBtn = document.getElementById("exportBtn");
const previewMount = document.getElementById("previewMount");
const ideaInput = document.getElementById("idea");
const themeInput = document.getElementById("theme");
const toneInput = document.getElementById("tone");

let latestMarkup = "";

const toneWords = {
  bold: {
    kicker: "Ship fast",
    style: "high-impact",
    verb: "dominate"
  },
  playful: {
    kicker: "Fun wins",
    style: "friendly",
    verb: "spark joy"
  },
  professional: {
    kicker: "Built for teams",
    style: "credible",
    verb: "deliver"
  }
};

function normalizeIdea(text) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean || "AI assistant that turns raw ideas into launch-ready content";
}

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

function titleFromIdea(idea) {
  const first = idea.split(" ").slice(0, 4).join(" ");
  return `${first.replace(/[^\w\s-]/g, "")} Studio`;
}

function buildCards(idea, tone) {
  const base = [
    "One-click onboarding",
    "Live output preview",
    "Instant social snippets"
  ];

  const descriptions = {
    bold: [
      `Turn ${idea.toLowerCase()} into a launch asset stack in minutes.`,
      "See hero copy, features, and proof points materialize instantly.",
      "Publish fresh teaser posts without leaving your workflow."
    ],
    playful: [
      `Give ${idea.toLowerCase()} a personality users remember.`,
      "Watch your landing page pop into place like magic blocks.",
      "Get bite-sized posts ready for your next hype drop."
    ],
    professional: [
      `Structure ${idea.toLowerCase()} into a clear go-to-market narrative.`,
      "Preview polished sections before handing off to stakeholders.",
      "Generate concise promotion copy aligned with product positioning."
    ]
  };

  return base.map((title, i) => ({ title, body: descriptions[tone][i] }));
}

function generateMarkup() {
  const idea = normalizeIdea(ideaInput.value);
  const safeIdea = escapeHtml(idea);
  const tone = toneInput.value;
  const theme = themeInput.value;
  const words = toneWords[tone];
  const title = escapeHtml(titleFromIdea(idea));
  const cards = buildCards(idea, tone).map((card) => ({
    title: escapeHtml(card.title),
    body: escapeHtml(card.body)
  }));

  return `
    <article class="lp theme-${theme}">
      <section class="lp-hero">
        <p class="lp-kicker">${words.kicker}</p>
        <h2 class="lp-title">${title}</h2>
        <p class="lp-blurb">A ${words.style} AI product page for <strong>${safeIdea}</strong>. Designed to ${words.verb} conversion from first click.</p>
      </section>
      <section class="lp-grid">
        ${cards
          .map(
            (card) => `
              <div class="lp-item">
                <h4>${card.title}</h4>
                <p>${card.body}</p>
              </div>
            `
          )
          .join("")}
      </section>
      <section class="lp-proof">
        <span>Estimated setup: <strong>under 8 minutes</strong></span>
        <span>Share-ready blocks: <strong>Hero, Features, Social</strong></span>
        <span>Output mode: <strong>Instant prototype</strong></span>
      </section>
    </article>
  `;
}

function render() {
  latestMarkup = generateMarkup();
  previewMount.innerHTML = latestMarkup;
}

function buildExportDocument() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Generated Landing Page</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; background: #f7f8fc; }
    .lp { border-radius: 14px; overflow: hidden; border: 1px solid rgba(0,0,0,.08); max-width: 900px; margin: 0 auto; background: #fff; }
    .lp-hero { padding: 20px; }
    .lp-kicker { margin: 0 0 8px; font-size: 12px; letter-spacing: .12em; text-transform: uppercase; font-weight: 700; }
    .lp-title { margin: 0; font-size: 36px; line-height: 1.1; }
    .lp-blurb { margin: 10px 0 0; color: #222; }
    .lp-grid { display: grid; gap: 10px; grid-template-columns: repeat(3,minmax(0,1fr)); padding: 16px; }
    .lp-item { border: 1px solid rgba(0,0,0,.1); border-radius: 10px; padding: 12px; }
    .lp-item h4 { margin: 0 0 6px; }
    .lp-item p { margin: 0; color: #444; }
    .lp-proof { border-top: 1px solid rgba(0,0,0,.08); padding: 16px; display: flex; gap: 8px; justify-content: space-between; flex-wrap: wrap; }
    .theme-neo-sunset .lp-hero { background: linear-gradient(135deg, #ff8f6b, #ffd166); }
    .theme-mint-grid .lp-hero { background: linear-gradient(135deg, #8bf3e3, #d5ffe4); }
    .theme-amber-paper .lp-hero { background: linear-gradient(135deg, #ffe2a3, #fff4d4); }
    @media (max-width: 720px) { .lp-grid { grid-template-columns: 1fr; } .lp-title { font-size: 28px; } }
  </style>
</head>
<body>
${latestMarkup}
</body>
</html>`;
}

function exportHtml() {
  if (!latestMarkup) {
    render();
  }

  const blob = new Blob([buildExportDocument()], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "generated-landing-page.html";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

generateBtn.addEventListener("click", render);
exportBtn.addEventListener("click", exportHtml);

render();
