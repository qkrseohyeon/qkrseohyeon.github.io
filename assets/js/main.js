// 이미지 크게 보기 + 유튜브 영상 보기 (하나의 창을 같이 씁니다)
(() => {
  const viewer = document.querySelector("dialog.viewer");
  if (!viewer) return;
  const stage = viewer.querySelector(".viewer-stage");
  const caption = viewer.querySelector(".viewer-caption");
  let group = [];
  let index = 0;

  const showImage = () => {
    const src = group[index];
    stage.replaceChildren();
    const img = document.createElement("img");
    img.src = src.currentSrc || src.src;
    img.alt = src.alt;
    stage.append(img);
    caption.textContent = src.alt;
  };

  const open = () => {
    if (!viewer.open) viewer.showModal();
    document.documentElement.classList.add("is-locked");
  };

  // 이미지: 같은 슬라이드 안의 확대 가능한 이미지끼리 넘겨 봅니다.
  document.addEventListener("click", (e) => {
    const img = e.target.closest("img.zoom");
    if (!img) return;
    const slide = img.closest(".slide") || document;
    group = [...slide.querySelectorAll("img.zoom")];
    index = group.indexOf(img);
    viewer.classList.remove("is-video", "is-vertical");
    viewer.classList.toggle("is-single", group.length < 2);
    showImage();
    open();
  });

  // 유튜브: 클릭하면 사이트 안에서 재생합니다. (Ctrl/⌘ 클릭은 유튜브 새 탭)
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-youtube]");
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(link.dataset.youtube)}?autoplay=1&rel=0&playsinline=1`;
    frame.title = "작품 영상";
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    stage.replaceChildren(frame);
    caption.replaceChildren();
    const out = document.createElement("a");
    out.href = link.href;
    out.target = "_blank";
    out.rel = "noopener";
    out.textContent = "유튜브에서 보기";
    caption.append(out);
    viewer.classList.add("is-video");
    viewer.classList.toggle("is-vertical", link.hasAttribute("data-vertical"));
    open();
  });

  const step = (d) => {
    if (viewer.classList.contains("is-video") || group.length < 2) return;
    index = (index + d + group.length) % group.length;
    showImage();
  };
  viewer.querySelector(".viewer-prev").addEventListener("click", () => step(-1));
  viewer.querySelector(".viewer-next").addEventListener("click", () => step(1));
  viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (e) => {
    if (e.target === viewer || e.target === stage) viewer.close();
  });
  viewer.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  viewer.addEventListener("close", () => {
    stage.replaceChildren(); // 영상 정지
    document.documentElement.classList.remove("is-locked");
  });
})();

// 자동 재생 영상: 한 화면 앞에서 미리 불러오고, 화면에 보일 때만 재생합니다. (데이터 절약)
(() => {
  const videos = document.querySelectorAll("video[data-autoplay]");
  if (!videos.length) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const loader = new IntersectionObserver((entries) => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (!isIntersecting) return;
      v.preload = "auto";
      v.load();
      if (v.dataset.visible && !still) v.play().catch(() => {});
      loader.unobserve(v);
    });
  }, { rootMargin: "100% 0px" });
  const player = new IntersectionObserver((entries) => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) v.dataset.visible = "1"; else delete v.dataset.visible;
      if (isIntersecting && !still) v.play().catch(() => {});
      else v.pause();
    });
  });
  videos.forEach((v) => {
    // 재생할 수 없는 영상이면 숨겨서 아래 깔린 사진이 보이게 합니다.
    const fail = () => { v.closest(".vclip").hidden = true; };
    v.addEventListener("error", fail);
    v.querySelectorAll("source").forEach((s) => s.addEventListener("error", fail));
    if (still) v.controls = true; // 동작 줄이기 설정이면 자동 재생 대신 재생 버튼
    loader.observe(v);
    player.observe(v);
  });
})();

// 회사별 작품 순서: 주소 뒤에 ?order=jeong,gwangju-lantern,night-festival (또는 기본 순서 번호로 ?order=2,3,1)
// 한 번 들어오면 같은 창에서는 순서가 유지되고(목차 번호, 이전/다음 작업), ?order=default 로 기본 순서로 돌아갑니다.
(() => {
  const data = document.getElementById("works-data");
  if (!data) return;
  const works = JSON.parse(data.textContent);
  const keys = works.map((w) => w.key);
  const STORE = "work-order";
  const param = new URLSearchParams(location.search).get("order");
  try {
    if (param !== null) {
      const picked = [];
      param.split(",").map((t) => t.trim()).forEach((t) => {
        const k = /^\d+$/.test(t) ? keys[Number(t) - 1] : t;
        if (keys.includes(k) && !picked.includes(k)) picked.push(k);
      });
      if (picked.length) sessionStorage.setItem(STORE, [...picked, ...keys.filter((k) => !picked.includes(k))].join(","));
      else sessionStorage.removeItem(STORE);
    }
  } catch (e) { /* 저장소를 못 쓰는 환경이면 기본 순서 */ }
  let order;
  try { order = (sessionStorage.getItem(STORE) || "").split(",").filter((k) => keys.includes(k)); } catch (e) { order = []; }
  if (!order.length) return;
  order = [...order, ...keys.filter((k) => !order.includes(k))];

  // 목차 카드 순서와 번호
  const list = document.querySelector(".ct-cards");
  if (list) {
    order.forEach((k, i) => {
      const li = list.querySelector(`.ct-item[data-key="${k}"]`);
      if (!li) return;
      list.append(li);
      const num = li.querySelector(".ct-num");
      if (num) num.textContent = String(i + 1).padStart(2, "0");
    });
  }

  // 작품 페이지의 이전/다음 작업
  const here = document.querySelector(".work[data-work]")?.dataset.work;
  const i = order.indexOf(here);
  if (i >= 0) {
    const set = (sel, k) => {
      const a = document.querySelector(`.work-nav [data-nav="${sel}"]`);
      const w = works.find((x) => x.key === k);
      if (!a || !w) return;
      a.href = w.url;
      a.querySelector("strong").textContent = w.title;
    };
    set("prev", order[(i - 1 + order.length) % order.length]);
    set("next", order[(i + 1) % order.length]);
  }
})();
