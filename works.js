// Portfolio section. To add or edit a work, change the "works" list; its id must match a <dialog> in index.html.
(() => {
  "use strict";

  const companies = {
    crazysprout: "CRAZYSPROUT",
    extreme: "Electronics Extreme",
    varisoft: "Varisoft",
    garena: "Garena Thailand",
    cubinet: "Cubinet"
  };

  const works = [
    {
      id: "p-aura",
      company: "crazysprout",
      image: "img/cs-aura.webp",
      width: 1154, height: 768,
      title: "Aura Kingdom Website",
      th: "Flow และ Mockup เว็บไซต์เกม",
      en: "Game website flow and mockup",
      position: "50% 0%"
    },
    {
      id: "p-worldcup",
      company: "crazysprout",
      image: "img/cs-worldcup.webp",
      width: 1600, height: 900,
      title: "Football World Cup Event",
      th: "Flow และกลไกกิจกรรมทายแชมป์ในเกม",
      en: "Flow and mechanics of an in-game prediction event"
    },
    {
      id: "p-system",
      company: "crazysprout",
      image: "img/cs-ga-journey.webp",
      width: 1600, height: 900,
      title: "Game Analysis",
      th: "วิเคราะห์เกม MMORPG ตั้งแต่ผู้เล่นจริงจนถึงข้อเสนอปรับระบบ",
      en: "MMORPG review, from real play to system proposals"
    },
    {
      id: "p-translate",
      company: "crazysprout",
      image: "img/cs-ak-translate.webp",
      width: 1600, height: 900,
      title: "Aura Kingdom Translation Files",
      th: "จัดไฟล์แปลและแบ่งงานให้ทีม 6 คน",
      en: "Translation files organized for a team of 6"
    },
    {
      id: "p-steam",
      company: "crazysprout",
      image: "img/cs-ak-feedback.webp",
      width: 1600, height: 900,
      title: "Aura Kingdom Steam Feedback",
      th: "สรุปเสียงผู้เล่นเป็นสิ่งที่ทีมควรทำ",
      en: "Player feedback turned into actions"
    },
    {
      id: "a-dashboard",
      company: "crazysprout",
      image: "img/ai-dashboard.webp",
      width: 1440, height: 810,
      title: "Game Dashboard",
      th: "รวมตัวเลขสำคัญของเกมไว้หน้าเดียว อัปเดตเองทุกวัน",
      en: "Key game metrics on one page, updated daily"
    },
    {
      id: "a-qa",
      company: "crazysprout",
      image: "img/ai-qa-item.webp",
      width: 1440, height: 810,
      title: "QA Item",
      th: "ตรวจเอกสารไอเทมก่อนส่งต่อ ชี้จุดผิดพร้อมค่าที่ควรเป็น",
      en: "Checks item documents before handoff and shows the right value"
    },
    {
      id: "a-youtube",
      company: "crazysprout",
      image: "img/ai-youtube.webp",
      width: 1440, height: 810,
      title: "YouTube Analysis",
      th: "ให้ AI สรุปความเห็นจากคลิปเป็นสิ่งที่ทีมควรทำ",
      en: "AI turns video feedback into actions for the team"
    },
    {
      id: "a-alert",
      company: "crazysprout",
      image: "img/ai-alert.webp",
      width: 1440, height: 810,
      title: "Daily Report Alert",
      th: "ส่งสรุปตัวเลขเกมเข้า Discord ทุกวัน",
      en: "Posts daily game metrics to Discord"
    },
    {
      id: "a-notion",
      company: "crazysprout",
      image: "img/ai-notion.webp",
      width: 1440, height: 810,
      title: "Daily Brief with Notion",
      th: "สรุปงานในแต่ละวันจาก Notion ให้ทีมเห็นในหน้าเดียว",
      en: "Turns the Notion task list into one daily page for the team"
    },
    {
      id: "p-ayothaya",
      company: "extreme",
      image: "img/w-ayothaya-cover.webp",
      width: 1200, height: 675,
      title: "Ayothaya: The Mystic Legacy",
      th: "ชุดไทย ปีกทอง และกิจกรรมหมุนวงล้อ",
      en: "Thai costume, golden wings and wheel event",
      game: "Tree of Savior Mobile"
    },
    {
      id: "p-wardrobe",
      company: "extreme",
      image: "img/w-wardrobe-hero.webp",
      width: 1600, height: 900,
      title: "Costume Enhancement System",
      th: "ชุดคอสตูมที่ให้สเตตัสถาวรและตีบวกได้",
      en: "Costumes with permanent stats and enhancement",
      game: "Tree of Savior Mobile"
    },
    {
      id: "p-proposal",
      company: "extreme",
      image: "img/w-tosm-proposal.webp",
      width: 1600, height: 900,
      title: "TOSM System Proposal",
      th: "ข้อเสนอปรับ 4 ระบบ ทำงานร่วมกับทีมพัฒนา",
      en: "Proposals for 4 systems with the developer",
      game: "Tree of Savior Mobile"
    },
    {
      id: "p-tree",
      company: "extreme",
      image: "img/w-tree-cover.webp",
      width: 1147, height: 645,
      title: "Tree of Treasure",
      th: "Flow และ Wireframe กิจกรรมกระดาน",
      en: "Board event flow and wireframe",
      game: "Tree of Savior Mobile"
    },
    {
      id: "p-wushu",
      company: "extreme",
      image: "img/w-wushu.webp",
      width: 936, height: 687,
      title: "Age of Wushu",
      th: "เว็บเกมและกิจกรรม Pre-Sale ธีมฝึกวิชา",
      en: "Game website and martial arts pre-sale event",
      position: "50% 43%"
    },
    {
      id: "p-yulgang",
      company: "extreme",
      image: "img/w-yulgang.webp",
      width: 799, height: 446,
      title: "Yulgang 3D Analysis",
      th: "วิเคราะห์เกมคู่แข่งก่อนตัดสินใจเปิดให้บริการ",
      en: "Competitor analysis to support a publishing decision"
    },
    {
      id: "p-ragnarok",
      company: "extreme",
      image: "img/ragnarok.webp",
      width: 735, height: 414,
      title: "Ragnarok Online",
      th: "เควสต์สงกรานต์ที่เน้นการเล่าเรื่อง และกิจกรรมรายเดือน",
      en: "Story-driven Songkran quest and monthly events"
    },
    {
      id: "p-fans",
      company: "varisoft",
      image: "img/w-fd.webp",
      width: 740, height: 416,
      title: "FANS Dungeon",
      th: "แคมเปญและกิจกรรมชุมชน",
      en: "Campaigns and community events"
    },
    {
      id: "p-thunder",
      company: "garena",
      image: "img/thunder-strike.webp",
      width: 760, height: 432,
      title: "Thunder Strike",
      th: "สื่อโปรโมตเกม",
      en: "Game promotion"
    },
    {
      id: "p-9yin",
      company: "cubinet",
      image: "img/w-yin.webp",
      width: 940, height: 529,
      title: "9Yin Online",
      th: "คู่มือผู้เล่นและงานซัพพอร์ต",
      en: "Player guides and support"
    }
  ];

  // Highlight tab: work ids in display order.
  const highlights = ["p-ayothaya", "a-dashboard", "p-ragnarok", "p-wardrobe", "a-youtube", "a-qa", "a-notion"];

  function worksFor(key) {
    if (key === "all") return works;
    if (key === "highlight") return highlights.map(id => works.find(work => work.id === id));
    return works.filter(work => work.company === key);
  }

  const root = document.documentElement;
  const section = document.getElementById("portfolio");
  const query = selector => section.querySelector(selector);
  const tabs = [...section.querySelectorAll(".tab")];
  const tablist = query(".tabs");
  const panel = query(".panel");
  const feature = query(".featured");
  const card = query(".card");
  const cover = query(".cover");
  const coverImage = query(".cover img");
  const companyLabel = query(".company");
  const title = query(".work-title");
  const thai = query('.description span[lang="th"]');
  const english = query('.description span[lang="en"]');
  const game = query(".game");
  const gameName = query(".game span");
  const controls = query(".carousel-nav");
  const previous = query("#previous");
  const next = query("#next");
  const stripWrap = query(".strip-wrap");
  const strip = query(".strip");
  const progress = query(".progress-mark");
  const currentNumber = query("#current-number");
  const totalNumber = query("#total-number");
  const status = query('[role="status"]');
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let filtered = worksFor("highlight");
  let current = 0;
  let activeCompany = "highlight";

  const pad = number => String(number).padStart(2, "0");
  const behavior = () => reducedMotion.matches ? "instant" : "smooth";
  const isThai = () => root.lang === "th";

  function revealWithin(container, item, animate = true) {
    if (!item || container.scrollWidth <= container.clientWidth + 1) return;

    const bounds = container.getBoundingClientRect();
    const target = item.getBoundingClientRect();
    const styles = getComputedStyle(container);
    const start = bounds.left + parseFloat(styles.paddingLeft);
    const end = bounds.right - parseFloat(styles.paddingRight);
    let delta = 0;

    if (target.left < start - 1) {
      delta = target.left - start;
    } else if (target.right > end + 1) {
      delta = target.right - end;
    }

    if (delta) {
      container.scrollBy({
        left: delta,
        behavior: animate ? behavior() : "instant"
      });
    }
  }

  function updateLabels() {
    tablist.setAttribute("aria-label", isThai() ? "หมวดผลงาน" : "Work categories");
    controls.setAttribute("aria-label", isThai() ? "เลื่อนดูผลงาน" : "Browse works");
    previous.setAttribute("aria-label", isThai() ? "ผลงานก่อนหน้า" : "Previous work");
    next.setAttribute("aria-label", isThai() ? "ผลงานถัดไป" : "Next work");
    strip.setAttribute("aria-label", isThai() ? "เลือกผลงาน" : "Select a work");

    tabs.forEach(tab => {
      const key = tab.dataset.company;
      const name = { highlight: "Highlight", all: "All" }[key] || companies[key];
      const count = worksFor(key).length;
      tab.querySelector(".count").textContent = count;
      tab.setAttribute("aria-label", isThai()
        ? `${name}, ${count} ผลงาน`
        : `${name}, ${count} ${count === 1 ? "work" : "works"}`);
    });

    [...strip.children].forEach((button, index) => {
      const work = filtered[index];
      button.setAttribute("aria-label", isThai()
        ? `เลือก ${work.title}, ${companies[work.company]}`
        : `Select ${work.title}, ${companies[work.company]}`);
    });
  }

  function announce() {
    const work = filtered[current];
    status.textContent = isThai()
      ? `${work.title}, ผลงานที่ ${current + 1} จาก ${filtered.length}`
      : `${work.title}, ${current + 1} of ${filtered.length}`;
  }

  function buildStrip() {
    const fragment = document.createDocumentFragment();

    filtered.forEach((work, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "preview";
      button.dataset.index = index;
      button.setAttribute("aria-pressed", String(index === current));
      button.setAttribute("aria-controls", "featured");

      const artwork = document.createElement("span");
      artwork.className = "preview-image";
      artwork.style.setProperty("--position", work.position || "50% 50%");

      const image = document.createElement("img");
      image.src = work.image;
      image.alt = "";
      image.width = work.width;
      image.height = work.height;
      image.draggable = false;
      image.decoding = "async";

      const label = document.createElement("span");
      label.className = "preview-title";
      label.textContent = work.title;

      artwork.append(image);
      button.append(artwork, label);
      fragment.append(button);
    });

    strip.replaceChildren(fragment);
    strip.scrollLeft = 0;
  }

  function showWork(index, { animate = true, notify = true, reveal = true } = {}) {
    current = Math.max(0, Math.min(index, filtered.length - 1));
    const work = filtered[current];
    const single = filtered.length === 1;

    card.dataset.open = work.id;
    cover.style.setProperty("--position", work.position || "50% 50%");
    coverImage.width = work.width;
    coverImage.height = work.height;
    coverImage.src = work.image;
    companyLabel.textContent = companies[work.company];
    title.textContent = work.title;
    thai.textContent = work.th;
    english.textContent = work.en;
    game.hidden = !work.game;
    gameName.textContent = work.game || "";

    feature.classList.toggle("is-single", single);
    controls.hidden = single;
    stripWrap.hidden = single;
    previous.disabled = current === 0;
    next.disabled = current === filtered.length - 1;

    currentNumber.textContent = pad(current + 1);
    totalNumber.textContent = pad(filtered.length);
    progress.style.setProperty("--portion", `${100 / filtered.length}%`);
    progress.style.setProperty("--offset", `${current * 100}%`);

    [...strip.children].forEach((button, index) => {
      button.setAttribute("aria-pressed", String(index === current));
    });

    if (reveal && !single) {
      revealWithin(strip, strip.children[current], animate);
    }

    if (animate && !reducedMotion.matches) {
      [companyLabel, title, thai.parentElement, game].forEach(element => {
        element.classList.remove("changing");
        void element.offsetWidth;
        element.classList.add("changing");
      });
    }

    if (notify) announce();
  }

  function selectCompany(tab, focus = false) {
    const key = tab.dataset.company;

    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });

    panel.setAttribute("aria-labelledby", tab.id);

    if (focus) tab.focus({ preventScroll: true });
    revealWithin(tablist, tab);

    if (activeCompany === key) return;

    activeCompany = key;
    filtered = worksFor(key);
    current = 0;
    buildStrip();
    updateLabels();
    showWork(0, { reveal: false });
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => selectCompany(tab));
  });

  tablist.addEventListener("keydown", event => {
    const index = tabs.indexOf(event.target);
    if (index < 0) return;

    let destination;

    switch (event.key) {
      case "ArrowRight":
        destination = (index + 1) % tabs.length;
        break;
      case "ArrowLeft":
        destination = (index - 1 + tabs.length) % tabs.length;
        break;
      case "Home":
        destination = 0;
        break;
      case "End":
        destination = tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectCompany(tabs[destination], true);
  });

  previous.addEventListener("click", () => {
    if (current > 0) showWork(current - 1);
  });

  next.addEventListener("click", () => {
    if (current < filtered.length - 1) showWork(current + 1);
  });

  strip.addEventListener("click", event => {
    const button = event.target.closest(".preview");
    if (!button) return;
    const index = Number(button.dataset.index);
    if (index !== current) showWork(index);
    else revealWithin(strip, button);
  });

  strip.addEventListener("keydown", event => {
    const button = event.target.closest(".preview");
    if (!button) return;

    const index = Number(button.dataset.index);
    let destination;

    switch (event.key) {
      case "ArrowRight":
        destination = Math.min(index + 1, filtered.length - 1);
        break;
      case "ArrowLeft":
        destination = Math.max(index - 1, 0);
        break;
      case "Home":
        destination = 0;
        break;
      case "End":
        destination = filtered.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    strip.children[destination].focus({ preventScroll: true });
    showWork(destination);
  });

  // The page header owns the language switch; follow it here.
  new MutationObserver(updateLabels).observe(root, { attributes: true, attributeFilter: ["lang"] });

  let resizeFrame;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      revealWithin(tablist, query('.tab[aria-selected="true"]'), false);
      if (!stripWrap.hidden) revealWithin(strip, strip.children[current], false);
    });
  });

  buildStrip();
  updateLabels();
  showWork(0, { animate: false, notify: false, reveal: false });
})();
