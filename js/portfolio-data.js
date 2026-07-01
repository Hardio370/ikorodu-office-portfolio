// =========================================================
// Portfolio dataset — rendered into homepage preview grid
// and the full Portfolio page grid.
// Generated "cover art" panels stand in for real before/after
// scans until real client samples are supplied.
// =========================================================

const PORTFOLIO_ITEMS = [
  {
    title: "The Salt Road",
    author: "R. Adeyemi",
    cat: "fiction",
    tag: "Fiction · Ebook",
    accent: "#1D5FA6",
    afterLines: ["Chapter Fourteen · The Crossing"],
    downloadable: true
  },
  {
    title: "Building Better Habits",
    author: "K. Marsh",
    cat: "nonfiction",
    tag: "Nonfiction · Paperback",
    accent: "#0E4D8C",
    afterLines: ["Chapter Two · The First Domino"],
    downloadable: true
  },
  {
    title: "Milo and the Moon Whale",
    author: "S. Okonjo",
    cat: "childrens",
    tag: "Children's · Picture Book",
    accent: "#3E8FCB",
    afterLines: ["Page 9"],
    downloadable: true
  },
  {
    title: "Ashes of Kavir",
    author: "T. Balogun",
    cat: "fiction",
    tag: "Fiction · Ebook + Print",
    accent: "#1D5FA6",
    afterLines: ["Chapter One · Ember"],
    downloadable: false
  },
  {
    title: "The Founder's Ledger",
    author: "P. Ihejirika",
    cat: "nonfiction",
    tag: "Nonfiction · Ebook",
    accent: "#0E4D8C",
    afterLines: ["Chapter Six · Runway"],
    downloadable: false
  },
  {
    title: "Wren in the Wildwood",
    author: "A. Coetzee",
    cat: "childrens",
    tag: "Children's · Paperback",
    accent: "#3E8FCB",
    afterLines: ["Page 14"],
    downloadable: false
  },
  {
    title: "Paperback: Ashes of Kavir",
    author: "T. Balogun",
    cat: "paperback",
    tag: "Paperback Interior",
    accent: "#16324F",
    afterLines: ["Trim 5.5\" × 8.5\" · Running Heads"],
    downloadable: false
  },
  {
    title: "Ebook: The Salt Road",
    author: "R. Adeyemi",
    cat: "ebook",
    tag: "Ebook Interior",
    accent: "#1D5FA6",
    afterLines: ["Reflowable EPUB3"],
    downloadable: true
  }
];

function renderPortfolioItem(item, index) {
  const before = `
    <div class="ba-before">
      <div class="cover-art before-art" style="background:${item.accent}0D;">
        <div class="cover-mock">NO DROP CAPS
NO RUNNING HEADS
INCONSISTENT SPACING
UNRESOLVED WIDOWS<span class="by">— raw ${item.author} draft, .docx</span></div>
      </div>
    </div>`;
  const after = `
    <div class="ba-after">
      <div class="cover-art" style="background:var(--card);">
        <div class="running-head" style="font-family:var(--font-mono); font-size:9.5px; letter-spacing:.1em; text-transform:uppercase; color:var(--muted); margin-bottom:10px;">${item.afterLines[0]}</div>
        <div class="title" style="color:${item.accent}; font-size:15px;">${item.title}</div>
        <div class="sub" style="font-size:9px; color:var(--muted); margin-top:6px;">${item.author}</div>
      </div>
    </div>`;
  return `
    <div class="p-item" data-cat="${item.cat}">
      <div class="ba-slider">
        ${before}
        ${after}
        <span class="ba-tag before">Manuscript</span>
        <span class="ba-tag after">Typeset</span>
        <div class="ba-handle"></div>
        <input type="range" min="0" max="100" value="50" aria-label="Compare before and after for ${item.title}">
      </div>
      <div class="p-meta">
        <span class="tag">${item.tag}</span>
        <h4>${item.title}</h4>
        <a class="card-link" href="#" data-lightbox>Enlarge →</a>
        ${item.downloadable ? `<div style="margin-top:8px;"><a class="dl" href="#" download>Download Sample ${item.cat === 'ebook' ? 'EPUB' : 'PDF'} →</a></div>` : ""}
      </div>
    </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const preview = document.getElementById("preview-grid");
  if (preview) {
    preview.innerHTML = PORTFOLIO_ITEMS.slice(0, 6).map(renderPortfolioItem).join("");
  }
  const full = document.getElementById("portfolio-grid");
  if (full) {
    full.innerHTML = PORTFOLIO_ITEMS.map(renderPortfolioItem).join("");
  }
  // re-init interactive bits now that items exist
  if (window.initBeforeAfterSlidersPublic) window.initBeforeAfterSlidersPublic();
  if (window.initLightboxPublic) window.initLightboxPublic();
});
