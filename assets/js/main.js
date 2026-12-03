// 영상: 클릭하면 그때 유튜브를 불러옵니다.
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".video-poster");
  if (!btn) return;
  const id = btn.dataset.youtube;
  const iframe = document.createElement("iframe");
  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1`;
  iframe.title = btn.dataset.title || "작품 영상";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  btn.replaceWith(iframe);
  iframe.focus();
});

// 이미지 크게 보기
(() => {
  const box = document.querySelector(".lightbox");
  if (!box || typeof box.showModal !== "function") return;
  const imgs = [...document.querySelectorAll("img[data-zoom]")];
  if (!imgs.length) return;
  const view = box.querySelector("img");
  const cap = box.querySelector(".lightbox-caption");
  let i = 0;
  let opener = null;

  const captionOf = (img) => img.closest("figure")?.querySelector("figcaption")?.textContent.trim() || img.alt || "";
  const show = (n) => {
    i = (n + imgs.length) % imgs.length;
    view.src = imgs[i].currentSrc || imgs[i].src;
    view.alt = imgs[i].alt;
    cap.textContent = captionOf(imgs[i]);
  };
  const open = (img) => {
    opener = img;
    box.classList.toggle("is-single", imgs.length < 2);
    show(imgs.indexOf(img));
    box.showModal();
  };

  imgs.forEach((img) => {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", `${img.alt || "이미지"} 크게 보기`);
    img.addEventListener("click", () => open(img));
    img.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(img); }
    });
  });

  box.querySelector(".lightbox-close").addEventListener("click", () => box.close());
  box.querySelector(".lightbox-prev").addEventListener("click", () => show(i - 1));
  box.querySelector(".lightbox-next").addEventListener("click", () => show(i + 1));
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
  box.addEventListener("close", () => { view.removeAttribute("src"); opener?.focus(); });
})();
