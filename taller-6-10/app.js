const STORAGE_KEY = "directorio_perfiles_v1";

const PERFILES_INICIALES = [
  {
    id: 1,
    nombre: "Carlos Basurto",
    rol: "Estudiante de Ingeniería de Software",
    edad: 21,
    hobbies: "Programación, Gaming, Fútbol"
  },
  {
    id: 2,
    nombre: "Ana Morales",
    rol: "Diseñadora UI/UX",
    edad: 22,
    hobbies: "Ilustración, Cine, Música"
  }
];

function obtenerPerfiles() {
  const guardado = localStorage.getItem(STORAGE_KEY);
  if (!guardado) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(PERFILES_INICIALES));
    return [...PERFILES_INICIALES];
  }
  return JSON.parse(guardado);
}

let perfiles = obtenerPerfiles();

const form = document.getElementById("perfil-form");
const lista = document.getElementById("lista-perfiles");
const totalSpan = document.getElementById("total-perfiles");
const btnRestaurar = document.getElementById("btn-restaurar");

function guardarYRenderizar() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(perfiles));
  renderizarPerfiles();
}

function renderizarPerfiles() {
  totalSpan.textContent = perfiles.length;
  lista.innerHTML = "";

  perfiles.forEach((perfil) => {
    const card = document.createElement("article");
    card.className = "tarjeta";
    card.innerHTML = `
      <div>
        <h3>${perfil.nombre}</h3>
        <p class="rol">${perfil.rol}</p>
        <p class="detalle"><strong>Edad:</strong> ${perfil.edad} años</p>
        <p class="detalle"><strong>Hobbies:</strong> ${perfil.hobbies}</p>
      </div>
      <button type="button" class="btn-eliminar" data-id="${perfil.id}">Eliminar</button>
    `;
    lista.appendChild(card);
  });

  document.querySelectorAll(".btn-eliminar").forEach((boton) => {
    boton.addEventListener("click", () => {
      const id = Number(boton.getAttribute("data-id"));
      perfiles = perfiles.filter((p) => p.id !== id);
      guardarYRenderizar();
    });
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nuevoPerfil = {
    id: Date.now(),
    nombre: document.getElementById("nombre").value.trim(),
    rol: document.getElementById("rol").value.trim(),
    edad: Number(document.getElementById("edad").value),
    hobbies: document.getElementById("hobbies").value.trim()
  };

  perfiles.unshift(nuevoPerfil);
  guardarYRenderizar();
  form.reset();
});

btnRestaurar.addEventListener("click", () => {
  perfiles = [...PERFILES_INICIALES];
  guardarYRenderizar();
});

renderizarPerfiles();