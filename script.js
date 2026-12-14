
(() => {
  "use strict";

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  function closeModal() {
    $("#modal")?.classList.remove("open");
  }

  function openModal(type) {
    const modal = $("#modal");
    const content = $("#modalContent");
    const title = $("#modalTitle");

    if (!modal || !content || !title) return;

    let heading = "Informação";
    let html = "";

    if (type === "protocolo") {
      heading = "Protocolo digital demonstrativo";
      html = `
        <p>Formulário de teste. Os dados não serão enviados.</p>
        <form id="demoForm">
          <div class="field">
            <label>Assunto</label>
            <select required>
              <option value="">Selecione</option>
              <option>Iluminação pública</option>
              <option>Limpeza urbana</option>
              <option>Manutenção de vias</option>
              <option>Outro assunto</option>
            </select>
          </div>
          <div class="field">
            <label>Descrição</label>
            <textarea required placeholder="Descreva sua solicitação"></textarea>
          </div>
          <button class="primary" type="submit">Gerar protocolo</button>
        </form>
        <div class="notice" id="notice"></div>`;
    } else if (type === "ouvidoria") {
      heading = "Fale com a Prefeitura";
      html = `
        <p>Canal demonstrativo de atendimento.</p>
        <form id="demoForm">
          <div class="field">
            <label>Tipo de mensagem</label>
            <select required>
              <option value="">Selecione</option>
              <option>Sugestão</option>
              <option>Elogio</option>
              <option>Reclamação</option>
              <option>Dúvida</option>
            </select>
          </div>
          <div class="field">
            <label>Mensagem</label>
            <textarea required placeholder="Escreva sua mensagem"></textarea>
          </div>
          <button class="primary" type="submit">Enviar mensagem</button>
        </form>
        <div class="notice" id="notice"></div>`;
    } else {
      heading = "Área demonstrativa";
      html = `
        <p>Este recurso é ilustrativo e não está conectado a documentos oficiais.</p>
        <button class="primary" id="okBtn">Entendi</button>`;
    }

    title.textContent = heading;
    content.innerHTML = html;
    modal.classList.add("open");

    const form = $("#demoForm", content);

    if (form) {
      form.addEventListener("submit", event => {
        event.preventDefault();

        const notice = $("#notice", content);

        if (type === "protocolo") {
          const code = "AC-" +
            Math.random().toString(36).slice(2, 8).toUpperCase();

          notice.textContent =
            "Protocolo de teste: " + code +
            ". Nenhum envio real foi realizado.";
        } else {
          notice.textContent =
            "Mensagem registrada apenas nesta demonstração.";
        }

        notice.classList.add("show");
        form.reset();
      });
    }

    $("#okBtn", content)?.addEventListener("click", closeModal);
  }

  function initializePortal() {

    $$("[data-modal]").forEach(element => {
      element.addEventListener("click", event => {
        event.preventDefault();
        openModal(element.dataset.modal);
      });
    });

    $("#closeModal")?.addEventListener("click", closeModal);

    $("#modal")?.addEventListener("click", event => {
      if (event.target.id === "modal") closeModal();
    });

    const menu = $("#menuBtn");
    const nav = $("#navlinks");

    menu?.addEventListener("click", () => {
      nav?.classList.toggle("open");
    });

    $$("#navlinks a").forEach(link => {
      link.addEventListener("click", () => {
        nav?.classList.remove("open");
      });
    });

    const searchButton = $("#searchBtn");
    const searchPanel = $("#searchpanel");
    const searchInput = $("#searchInput");
    const searchResults = $("#searchResults");

    searchButton?.addEventListener("click", () => {
      searchPanel?.classList.toggle("show");
      if (searchPanel?.classList.contains("show")) {
        searchInput?.focus();
      }
    });

    const pages = [
      ["Início", "#inicio"],
      ["Prefeitura", "#prefeitura"],
      ["Notícias", "#noticias"],
      ["Serviços digitais", "#servicos"],
      ["Protocolo digital", "#servicos"],
      ["Ouvidoria", "#contato"],
      ["Secretarias", "#secretarias"],
      ["Transparência", "#transparencia"],
      ["Agenda municipal", "#agenda"],
      ["Saúde", "#saude"],
      ["Educação", "#educacao"],
      ["Transporte", "#mobilidade"],
      ["Obras", "#obras"],
      ["Meio ambiente", "#ambiente"],
      ["Cultura e turismo", "#cultura"],
      ["Assistência social", "#social"],
      ["Finanças", "#financas"],
      ["Contato", "#contato"]
    ];

    searchInput?.addEventListener("input", event => {
      const query = event.target.value.toLocaleLowerCase("pt-BR").trim();

      if (!searchResults) return;

      if (!query) {
        searchResults.innerHTML = "";
        return;
      }

      const results = pages.filter(page =>
        page[0].toLocaleLowerCase("pt-BR").includes(query)
      );

      searchResults.innerHTML = results.length
        ? results.map(page =>
            `<a href="${page[1]}">${page[0]} →</a>`
          ).join("")
        : "<span>Nenhum resultado encontrado.</span>";
    });

    $("#contrastBtn")?.addEventListener("click", () => {
      document.body.classList.toggle("dark");
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeModal();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializePortal);
  } else {
    initializePortal();
  }

})();
