/* ==========================================================
   CARROSSEL BÁSICO EM JS PURO
   - Seleciona slides
   - Cria bolinhas (dots)
   - Avança automaticamente a cada X segundos
   - Controles anterior/próximo
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero");
  const slides = Array.from(hero.querySelectorAll(".slide"));
  const prevBtn = hero.querySelector(".prev");
  const nextBtn = hero.querySelector(".next");
  const dotsBox = hero.querySelector(".dots");

  // Define o fundo de cada slide a partir do atributo data-bg
  slides.forEach(slide => {
    const bg = slide.getAttribute("data-bg");
    slide.style.backgroundImage = bg;
  });

  // Cria indicadores (dots) dinamicamente para cada slide
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Ir para o slide ${i + 1}`);
    dot.addEventListener("click", () => goTo(i));
    dotsBox.appendChild(dot);
  });

  let current = 0;
  let timer = null;

  function render() {
    slides.forEach((el, i) => {
      el.classList.toggle("is-active", i === current);
    });
    dotsBox.querySelectorAll("button").forEach((b, i) => {
      b.setAttribute("aria-current", i === current ? "true" : "false");
    });
  }

  function goTo(index) {
    current = (index + slides.length) % slides.length; // loop circular
    render();
    restartTimer();
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  nextBtn.addEventListener("click", next);
  prevBtn.addEventListener("click", prev);

  // 8 segundos
function startTimer() { timer = setInterval(next, 8000); }
  function stopTimer() { clearInterval(timer); }
  function restartTimer() { stopTimer(); startTimer(); }

  // Pausa o autoplay quando o mouse estiver sobre o hero
  hero.addEventListener("mouseenter", stopTimer);
  hero.addEventListener("mouseleave", startTimer);

  // Inicializa
  render();
  startTimer();

  /* ==========================================================
     MENU MOBILE
     - Abre/fecha a barra de navegação principal
     ========================================================== */
  const hamburger = document.getElementById("hamburger");
  const mainNav = document.querySelector(".main-nav");
  hamburger.addEventListener("click", () => {
    mainNav.classList.toggle("is-open");
  });

  /* ==========================================================
     CARRINHO (simples para demonstração)
     - Botões "Adicionar ao carrinho" aumentam o contador
     - Mostra um "toast" de confirmação
     ========================================================== */
  const cartCount = document.getElementById("cart-count");
  const toast = document.getElementById("toast");
  let count = 0;

  function showToast(msg = "Item adicionado ao carrinho!") {
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  }

  document.querySelectorAll(".add-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");
      const nome = card?.dataset?.nome;
      const preco = Number(card?.dataset?.preco || 0);
      count++;
      cartCount.textContent = String(count);
      showToast(`“${nome}” (R$ ${preco.toFixed(2)}) adicionado!`);
    });
  });

  /* ==========================================================
     FORMULÁRIOS DE BUSCA/NEWSLETTER (demo)
     - Apenas evita recarregar a página e mostra feedback
     ========================================================== */
  const searchForm = document.querySelector(".search");
  searchForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const termo = (document.getElementById("q")?.value || "").trim();
    const destino = (document.getElementById("destino")?.value || "").trim();
    showToast(`Buscando “${termo || "tudo"}” ${destino ? "em " + destino : ""}…`);
  });

  const newsForm = document.querySelector(".newsletter");
  newsForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Obrigado por assinar a newsletter!");
  });
});
