let peliculasData = [];

async function cargarPeliculas() {
  const response = await fetch("departamento.json");
  peliculasData = await response.json();
  mostrarPeliculas(peliculasData);
}

function mostrarPeliculas(peliculas) {
  const movieGrid = document.querySelector(".movie-grid");
  movieGrid.innerHTML = "";
  peliculas.forEach((pelicula) => {
    const movieItem = document.createElement("div");
    movieItem.className = "movie-item";

    movieItem.style.cursor = "pointer";
    movieItem.setAttribute("data-movie-id", pelicula.id);

    movieItem.innerHTML = `
      <img src="${pelicula.imagen}" alt="${pelicula.ciudad}" />
      <div class="movie-info">
        <h3>${pelicula.ciudad}</h3>
        <p>${pelicula.nombre}</p>
        <p>${pelicula.precio_actual}</p>
        <p>${pelicula.precio_anterior}</p>
        <p>${pelicula.habitaciones}</p>
        <p>${pelicula.baños}</p>
        <p>${pelicula.parqueaderos}</p>

        <div class="movie-details">
          
          <span class="nombre">${pelicula.categoria}</span>
          <span class="genre">${pelicula.longitud}</span>
          <span class="rating">⭐ ${pelicula.latitud}</span>
          <span class="rating">⭐ ${pelicula.area}</span>
        </div>
      </div>
    `;

    movieItem.addEventListener("click", () => {
      mostrarDetallesPelicula(pelicula.id);
    });

    movieGrid.appendChild(movieItem);
  });
}

function mostrarDetallesPelicula(peliculaId) {
  const pelicula = peliculasData.find((p) => p.id === peliculaId);

  // Rellenar el modal con los datos de la película
  document.getElementById("modalImage").src = pelicula.imagen;
  document.getElementById("modalImage").alt = pelicula.ciudad;
  document.getElementById("modalTitle").textContent = pelicula.ciudad;
  document.getElementById("modalYear").textContent = pelicula.categoria;
  document.getElementById("modalDuration").textContent = pelicula.duration;
  document.getElementById("modalGenre").textContent = pelicula.genre;
  document.getElementById("modalDirector").textContent = pelicula.director;
  document.getElementById("modalRating").textContent = pelicula.latitud;
  document.getElementById("modalSynopsis").textContent = pelicula.synopsis;

  // Mostrar el reparto
  const castContainer = document.getElementById("modalCast");
  castContainer.innerHTML = "";
  pelicula.cast.forEach((actor) => {
    const castSpan = document.createElement("span");
    castSpan.className = "cast-member";
    castSpan.textContent = actor;
    castContainer.appendChild(castSpan);
  });

  // Mostrar el modal
  document.getElementById("movieModal").classList.remove("hidden");
  document.body.style.overflow = "hidden"; // Prevenir scroll del body
}

// Función para cerrar el modal
function cerrarModal() {
  document.getElementById("movieModal").classList.add("hidden");
  document.body.style.overflow = "auto"; // Restaurar scroll del body
}

document.addEventListener("DOMContentLoaded", function () {
  // Cargar películas
  cargarPeliculas();

  // Evento para cerrar el modal al hacer clic en el botón de cerrar
  document.querySelector(".close-btn").addEventListener("click", cerrarModal);

  // Opcional: cerrar el modal al hacer clic fuera del contenido
  document.getElementById("movieModal").addEventListener("click", function (e) {
    if (e.target === this) {
      cerrarModal();
    }
  });
});
