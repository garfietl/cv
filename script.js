// Base de datos de entradas del blog (agrega aquí tus nuevos proyectos)
const posts = [
  {
    id: 1,
    category: "software",
    categoryLabel: "Software · .NET MAUI",
    date: "Septiembre 2026",
    title: "App multiplataforma para gestión de ligas de fútbol",
    summary:
      "Aplicación Android empaquetada en APK con generación de jornadas, tabla general, goleo, suspensiones y persistencia local en JSON.",
    content: `
      <p><strong>Problema:</strong> Administrar roles de juego, sanciones y estadísticas de equipos manualmente genera errores de conteo entre jornadas.</p>
      <p><strong>Solución técnica:</strong> Desarrollé una aplicación en C# con .NET MAUI usando almacenamiento local estructurado en JSON para operar sin conexión en cancha.</p>
      <p><strong>Resultados:</strong> Cálculo automático de posiciones, control de tarjetas y exportación rápida de jornadas.</p>
    `
  },
  {
    id: 2,
    category: "hardware",
    categoryLabel: "Hardware · Embebidos",
    date: "Octubre 2026",
    title: "Control de tracción diferencial con ESP32 y puente H L298N",
    summary:
      "Implementación de etapa de potencia aislada, control PWM para motores DC y depuración de comunicación serial durante carga de firmware.",
    content: `
      <p><strong>Problema:</strong> Ruido eléctrico y caídas de tensión al alimentar lógica y motores desde la misma fuente.</p>
      <p><strong>Solución técnica:</strong> Separación de tierras, alimentación dedicada para la etapa de potencia del L298N y ajuste de estabilidad en el bus serial UART.</p>
      <p><strong>Resultados:</strong> Respuesta estable en control de velocidad y dirección sin reinicios por brownout.</p>
    `
  },
  {
    id: 3,
    category: "cad",
    categoryLabel: "CAD · Manufactura PCB",
    date: "Septiembre 2026",
    title: "Diseño y fresado de PCB artesanal en router CNC",
    summary:
      "Flujo completo desde esquemático en Proteus hasta generación de código G en CopperCAM y mecanizado con brocas de carburo.",
    content: `
      <p><strong>Problema:</strong> Necesidad de prototipar placas de circuito impreso de doble validación sin esperar tiempos de envío externo.</p>
      <p><strong>Solución técnica:</strong> Ruteo con pistas anchas en Proteus, aislamiento de pistas con buril en V y perforación con brocas de tungsteno usando UGS.</p>
      <p><strong>Resultados:</strong> Placas funcionales listas para soldadura en menos de una hora.</p>
    `
  }
];

const postsGrid = document.getElementById("posts-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("post-modal");
const modalBody = document.getElementById("modal-body");
const closeModalBtn = document.getElementById("close-modal");
const themeToggle = document.getElementById("theme-toggle");

// Renderizar tarjetas de proyectos
function renderPosts(filter = "todos") {
  const filtered =
    filter === "todos" ? posts : posts.filter((post) => post.category === filter);

  postsGrid.innerHTML = filtered
    .map(
      (post) => `
      <article class="post-card">
        <div>
          <span class="post-meta">${post.categoryLabel} · ${post.date}</span>
          <h3>${post.title}</h3>
          <p>${post.summary}</p>
        </div>
        <button class="read-more" data-id="${post.id}">Leer caso técnico →</button>
      </article>
    `
    )
    .join("");
}

// Filtros por categoría
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderPosts(btn.dataset.filter);
  });
});

// Abrir modal del artículo completo
postsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".read-more");
  if (!btn) return;

  const post = posts.find((item) => item.id === Number(btn.dataset.id));
  if (!post) return;

  modalBody.innerHTML = `
    <span class="post-meta">${post.categoryLabel} · ${post.date}</span>
    <h2 style="margin: 0.5rem 0 1rem;">${post.title}</h2>
    <div style="display: grid; gap: 0.85rem;">${post.content}</div>
  `;
  modal.showModal();
});

closeModalBtn.addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

// Formulario de contacto vía mailto (sin backend requerido)
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const nombre = encodeURIComponent(data.get("nombre"));
  const email = encodeURIComponent(data.get("email"));
  const mensaje = encodeURIComponent(data.get("mensaje"));

  window.location.href = `mailto:tu-correo@ejemplo.com?subject=Contacto%20desde%20Blog-CV%20(%20${nombre}%20)&body=De:%20${nombre}%20(${email})%0A%0A${mensaje}`;
});

// Tema oscuro persistente
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
});

document.getElementById("year").textContent = new Date().getFullYear();
renderPosts();