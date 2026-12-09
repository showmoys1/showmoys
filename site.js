/* MOYS 공통 동작 — 모든 페이지가 함께 씁니다. 보통은 고칠 필요 없어요. */
{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const WORKS = window.MOYS_WORKS || [];
  const tones = ["#34306a,#b8606a", "#1f3b4d,#5f8f8a", "#4a2a3a,#c2704e", "#22263a,#6b6f9a", "#2e3a24,#a08a4a", "#3a2230,#8a5a8a"];

  /* 지금 보고 있는 메뉴 표시 */
  const page = document.body.dataset.page;
  for (const a of document.querySelectorAll(".nav a")) {
    if (a.dataset.nav === page) a.setAttribute("aria-current", "page");
  }

  /* 실제 사이트에서는 페이지 안에서 재생, 미리보기(임베드 불가)에서는 YouTube로 이동 */
  let canEmbed = true;
  try { canEmbed = window.self === window.top; } catch (e) { canEmbed = false; }
  if (!canEmbed) for (const n of document.querySelectorAll("[data-preview-note]")) n.hidden = false;

  /* 작품 카드 그리기 */
  const cardHTML = (w, i) => `
    <a class="card" href="https://www.youtube.com/watch?v=${esc(w.id)}" target="_blank" rel="noopener" data-id="${esc(w.id)}">
      <div class="thumb" style="--g:linear-gradient(135deg,${tones[i % tones.length]})">
        <span class="mk">MOYS</span>
        <img src="https://img.youtube.com/vi/${esc(w.id)}/maxresdefault.jpg" alt="" loading="lazy">
        <span class="play" aria-hidden="true"></span>
      </div>
      <div class="meta"><h3>${esc(w.title)}</h3><span class="tag">${esc(w.tag)}</span></div>
    </a>`;

  const fixThumbs = root => {
    for (const img of root.querySelectorAll("img")) {
      img.addEventListener("error", () => {
        if (img.src.includes("maxresdefault")) img.src = img.src.replace("maxresdefault", "hqdefault");
        else img.remove();
      });
    }
  };

  window.MOYS_renderWorks = (el, list) => {
    el.innerHTML = list.length
      ? list.map(w => cardHTML(w, WORKS.indexOf(w))).join("")
      : `<p class="lead" style="grid-column:1/-1;margin:0;padding:48px 0">새 작업을 준비하고 있습니다. 곧 이곳에서 보실 수 있어요.</p>`;
    fixThumbs(el);
  };

  for (const el of document.querySelectorAll("[data-works]")) {
    const limit = parseInt(el.dataset.works, 10);
    window.MOYS_renderWorks(el, limit ? WORKS.slice(0, limit) : WORKS);
  }

  /* 영상 재생 창 */
  const modal = document.getElementById("modal"), player = document.getElementById("player");
  if (modal && player) {
    const closeModal = () => { modal.classList.remove("on"); player.innerHTML = ""; };
    document.addEventListener("click", e => {
      const card = e.target.closest(".card[data-id]");
      if (!card || !canEmbed) return;
      e.preventDefault();
      player.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${esc(card.dataset.id)}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="영상 재생"></iframe>`;
      modal.classList.add("on");
      modal.querySelector(".x").focus();
    });
    modal.querySelector(".x").addEventListener("click", closeModal);
    modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
  }

  /* 이메일 복사 버튼 */
  for (const btn of document.querySelectorAll("[data-copy]")) {
    const label = btn.textContent;
    btn.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(btn.dataset.copy); btn.textContent = "복사됨"; }
      catch (e) { btn.textContent = btn.dataset.copy; }
      setTimeout(() => { btn.textContent = label; }, 2000);
    });
  }

  /* 메인 장면의 들판 고랑 */
  const fur = document.getElementById("furrows");
  if (fur) {
    let lines = "";
    for (let i = -16; i <= 16; i++) {
      lines += `<line x1="${800 + i * 18}" y1="562" x2="${800 + i * 230}" y2="790" stroke="${i % 2 ? "#00000055" : "#f3a86522"}" stroke-width="${i % 2 ? 3 : 2}"/>`;
    }
    fur.innerHTML = lines;
  }

  /* 타임코드 (24fps) */
  const tcs = document.querySelectorAll("[data-tc]");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (tcs.length && !reduce) {
    const pad = n => String(n).padStart(2, "0");
    const start = performance.now();
    const tick = now => {
      const f = Math.floor((now - start) / (1000 / 24));
      const s = Math.floor(f / 24);
      const t = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f % 24)}`;
      for (const el of tcs) el.textContent = t;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}
