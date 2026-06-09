const imageBase = "./assets/images/";

const slides = [
  {
    type: "cover",
    theme: "white",
    number: "01",
    label: "AI LANDING SERVICE",
    title: "让高端AI不再高端",
    subtitle: "AI智能工具与智能硬件落地服务项目。面向个人办公、本地商户与中小企业，提供可安装、可培训、可维护的一站式落地服务。",
    mark: "AI"
  },
  {
    type: "statement",
    theme: "dark",
    number: "02",
    label: "PROJECT LOGIC",
    title: "机会不在模型本身，而在最后一公里。",
    subtitle: "用户已经知道AI有价值，但缺少安装、配置、行业语境和持续维护能力。",
    items: [
      ["01", "把复杂AI工具包装成普通客户能购买、能启动、能复用的产品。"],
      ["02", "用硬件入口和可视化界面降低客户对抽象软件能力的理解成本。"],
      ["03", "通过SaaS订阅、模板库和售后SOP，把一次性交付转化为长期服务。"]
    ]
  },
  {
    type: "image",
    theme: "white",
    number: "03",
    title: "中美AI用户规模已经足够大",
    subtitle: "市场教育已经完成，下一阶段的竞争焦点会转向场景化交付。",
    image: "ppt-media-01.png",
    caption: "原PPT数据表：中美AI用户与AI Agent编程工具用户估算对比。"
  },
  {
    type: "image",
    theme: "dark",
    number: "04",
    title: "中国市场：高普及，低高阶工具渗透",
    subtitle: "生成式AI用户规模很大，但Agent编程工具仍然只覆盖极小比例的用户。",
    image: "ppt-media-03.png",
    caption: "中国AI用户结构估算：普通AI用户与Agent工具用户之间存在明显断层。"
  },
  {
    type: "image",
    theme: "white",
    number: "05",
    title: "美国市场：付费成熟，但断层仍在",
    subtitle: "高AI普及率不等于高自动化工作流渗透率。",
    image: "ppt-media-02.png",
    caption: "美国AI用户结构估算：Agent工具仍然属于深度用户和开发者圈层。"
  },
  {
    type: "image",
    theme: "dark",
    number: "06",
    title: "开发者市场已经验证AI工具价值",
    subtitle: "GitHub和Copilot证明AI工具可以进入真实工作流。",
    image: "ppt-media-04.png",
    caption: "GitHub开发者与Copilot用户估算：开发者市场是AI工具效率价值的早期验证场。"
  },
  {
    type: "image",
    theme: "white",
    number: "07",
    title: "Copilot不是终点，而是迁移样板",
    subtitle: "下一步是把开发者工作流能力迁移到普通商业场景。",
    image: "ppt-media-05.png",
    caption: "Copilot使用结构估算：AI工作流已经成立，但还没有充分走向非技术客户。"
  },
  {
    type: "matrix",
    theme: "white",
    number: "08",
    label: "PRODUCT MATRIX",
    title: "用四类产品覆盖不同落地场景",
    subtitle: "低门槛产品完成首次成交，订阅和私有化方案承接长期价值。",
    products: [
      ["U盘AI工具包", "个人办公、新手用户", "99-399元/套"],
      ["ESP32 AI小盒子", "民宿、展厅、门店", "399-1999元/套"],
      ["AI SaaS平台+模板库", "商户、中小企业", "39-299元/月"],
      ["AI工作站整机", "创作团队、隐私企业", "6999-39999元/套"]
    ]
  },
  {
    type: "image",
    theme: "dark",
    number: "09",
    title: "把命令行能力变成网页体验",
    subtitle: "客户不需要理解CLI，只需要进入网页和AI进行交流、执行任务。",
    image: "ppt-media-07.png",
    caption: "OpenClaw Web UI 原型：让AI工具从命令行走向可视化交互。"
  },
  {
    type: "image",
    theme: "white",
    number: "10",
    title: "安装器是交付稳定性的核心",
    subtitle: "客户电脑环境复杂，必须用离线包、环境检测和可视化流程降低失败率。",
    image: "ppt-media-09.png",
    caption: "OpenClaw Windows安装器：面向普通客户的一键部署入口。"
  },
  {
    type: "image",
    theme: "dark",
    number: "11",
    title: "模板资产决定复购能力",
    subtitle: "职业Skill工作包把一次性交付沉淀为可复用、可更新、可销售的资产。",
    image: "ppt-media-08.png",
    caption: "职业Skill工作包：面向不同岗位和行业的标准化能力包。"
  },
  {
    type: "image",
    theme: "white",
    number: "12",
    title: "商业闭环从真实触达开始",
    subtitle: "先验证真实需求，再沉淀标准交付，最后用订阅和模板库建立复利。",
    image: "ppt-media-06.png",
    caption: "早期运营验证素材：内容触达与交易数据可作为商业化信号。"
  },
  {
    type: "thanks",
    theme: "dark",
    number: "13",
    label: "THANK YOU",
    title: "答辩结束，感谢聆听",
    subtitle: "AI落地服务的价值，不止是把工具交到客户手里，而是让客户真正用起来、持续用下去。",
    line: "Q&A"
  }
];

const state = {
  index: 0,
  direction: "next"
};

const els = {
  slide: document.getElementById("slide"),
  indicator: document.getElementById("pageIndicator"),
  progress: document.getElementById("progressFill"),
  prev: document.getElementById("prevBtn"),
  next: document.getElementById("nextBtn")
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function imagePath(file) {
  return `${imageBase}${file}`;
}

function slideClass(slide, extra = "") {
  return `slide ${slide.theme || "white"} ${extra}`.trim();
}

function renderNumber(slide) {
  return `<div class="slide-number">${escapeHtml(slide.number)}</div>`;
}

function renderCover(slide) {
  return `
    <article class="${slideClass(slide, "cover-slide")}">
      ${renderNumber(slide)}
      <div class="cover-orbit" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div class="copy-panel cover-center fade-in">
        <p class="label">${escapeHtml(slide.label)}</p>
        <h1 class="headline">${escapeHtml(slide.title)}</h1>
        <p class="subline">${escapeHtml(slide.subtitle)}</p>
      </div>
      <div class="hero-mark" aria-hidden="true">${escapeHtml(slide.mark)}</div>
    </article>
  `;
}

function renderStatement(slide) {
  return `
    <article class="${slideClass(slide)}">
      ${renderNumber(slide)}
      <div class="statement-grid">
        <div class="fade-in">
          <p class="label">${escapeHtml(slide.label)}</p>
          <h1 class="headline medium">${escapeHtml(slide.title)}</h1>
          <p class="subline">${escapeHtml(slide.subtitle)}</p>
        </div>
        <div class="statement-list fade-in slow">
          ${slide.items.map(([number, text]) => `
            <div class="statement-item">
              <span>${escapeHtml(number)}</span>
              <strong>${escapeHtml(text)}</strong>
            </div>
          `).join("")}
        </div>
      </div>
    </article>
  `;
}

function renderImage(slide) {
  return `
    <article class="${slideClass(slide, "image-full")}">
      ${renderNumber(slide)}
      <div class="image-wrap ${escapeHtml(slide.theme)}">
        <img class="showcase-image slide-image" src="${imagePath(slide.image)}" alt="${escapeHtml(slide.caption)}">
      </div>
      <div class="image-caption fade-in">
        <strong>${escapeHtml(slide.title)}</strong>
        <span>${escapeHtml(slide.caption)}</span>
      </div>
    </article>
  `;
}

function renderMatrix(slide) {
  return `
    <article class="${slideClass(slide, "matrix-slide")}">
      ${renderNumber(slide)}
      <div class="matrix-stage">
        <div class="matrix-header fade-in">
          <p class="label">${escapeHtml(slide.label)}</p>
          <h1 class="headline small">${escapeHtml(slide.title)}</h1>
          <p class="subline">${escapeHtml(slide.subtitle)}</p>
        </div>
        <div class="matrix-list fade-in slow">
          ${slide.products.map(([name, scene, price]) => `
            <section class="matrix-card">
              <strong>${escapeHtml(name)}</strong>
              <p>${escapeHtml(scene)}</p>
              <span>${escapeHtml(price)}</span>
            </section>
          `).join("")}
        </div>
      </div>
    </article>
  `;
}

function renderThanks(slide) {
  return `
    <article class="${slideClass(slide, "thanks-slide")}">
      ${renderNumber(slide)}
      <div class="thanks-orbit" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div class="thanks-content fade-in">
        <p class="label">${escapeHtml(slide.label)}</p>
        <h1 class="headline">${escapeHtml(slide.title)}</h1>
        <p class="subline">${escapeHtml(slide.subtitle)}</p>
        <div class="thanks-line">${escapeHtml(slide.line)}</div>
      </div>
    </article>
  `;
}

const renderers = {
  cover: renderCover,
  statement: renderStatement,
  image: renderImage,
  matrix: renderMatrix,
  thanks: renderThanks
};

function render() {
  const slide = slides[state.index];
  els.slide.dataset.direction = state.direction;
  els.slide.innerHTML = renderers[slide.type](slide);
  els.indicator.textContent = `${String(state.index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  els.progress.style.width = `${((state.index + 1) / slides.length) * 100}%`;
  els.prev.disabled = state.index === 0;
  els.next.disabled = state.index === slides.length - 1;
  document.title = `${state.index + 1}/${slides.length} ${slide.title}`;
  const hash = `#slide-${state.index + 1}`;
  if (window.location.hash !== hash) {
    history.replaceState(null, "", hash);
  }
}

function goTo(index) {
  const next = Math.max(0, Math.min(slides.length - 1, index));
  if (next === state.index) {
    return;
  }
  state.direction = next > state.index ? "next" : "prev";
  state.index = next;
  render();
}

function go(delta) {
  goTo(state.index + delta);
}

function isEditableTarget(target) {
  return target instanceof HTMLElement && (
    target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(target.tagName)
  );
}

function handleKeydown(event) {
  if (isEditableTarget(event.target)) {
    return;
  }

  if (event.key === " " || event.key === "ArrowRight" || event.key === "PageDown") {
    event.preventDefault();
    go(1);
    return;
  }

  if (event.key === "ArrowLeft" || event.key === "PageUp") {
    event.preventDefault();
    go(-1);
    return;
  }

  if (event.key === "Home") {
    event.preventDefault();
    goTo(0);
    return;
  }

  if (event.key === "End") {
    event.preventDefault();
    goTo(slides.length - 1);
  }
}

function readHash() {
  const match = window.location.hash.match(/^#slide-(\d+)$/);
  if (!match) {
    return 0;
  }
  return Math.max(0, Math.min(slides.length - 1, Number(match[1]) - 1));
}

let touchStartX = 0;
let touchStartY = 0;

function handleTouchStart(event) {
  const touch = event.changedTouches[0];
  touchStartX = touch.clientX;
  touchStartY = touch.clientY;
}

function handleTouchEnd(event) {
  const touch = event.changedTouches[0];
  const dx = touch.clientX - touchStartX;
  const dy = touch.clientY - touchStartY;
  if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.4) {
    return;
  }
  go(dx < 0 ? 1 : -1);
}

function handlePointerMove(event) {
  document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
  document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
}

els.prev.addEventListener("click", () => go(-1));
els.next.addEventListener("click", () => go(1));
document.addEventListener("keydown", handleKeydown);
document.addEventListener("touchstart", handleTouchStart, { passive: true });
document.addEventListener("touchend", handleTouchEnd, { passive: true });
document.addEventListener("pointermove", handlePointerMove, { passive: true });
window.addEventListener("hashchange", () => {
  const next = readHash();
  if (next !== state.index) {
    state.index = next;
    render();
  }
});

state.index = readHash();
render();
