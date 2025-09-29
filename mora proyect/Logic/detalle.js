const contenedor = document.getElementById('detalle');
const params = new URLSearchParams(window.location.search);
const id = params.get('id');

// Portadas por título
const portadas = {
 "Castle in the Sky": "https://resizing.flixster.com/XJEyKmWnZKcptp4IOn8W-Rot9ck=/206x305/v2/https://resizing.flixster.com/WUXAFpXi7z8jLp3JmjlcfMCca6k=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2RhNjdjNjYyLTBhYmMtNDgxZi1iNThjLTY5MmYzYzgyOWE2Yi5qcGc=",
  "Grave of the Fireflies": "https://m.media-amazon.com/images/I/514YD52JS0L._AC_SY445_SX342_QL70_ML2_.jpg",
  "My Neighbor Totoro": "https://upload.wikimedia.org/wikipedia/en/0/02/My_Neighbor_Totoro_-_Tonari_no_Totoro_%28Movie_Poster%29.jpg",
  "Kiki's Delivery Service": "https://images.cdn1.buscalibre.com/fit-in/360x360/bb/52/bb52bd1bb5f9091a8b4e34d274e6b492.jpg",
  "Only Yesterday": "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/130/2025/03/24083155/tOSnFE9e82iH3ZAzSTtuOkBsabJ.jpg",
  "Porco Rosso": "https://i0.wp.com/gkids.com/wp-content/uploads/2024/05/PORCO_PorcoRosso_Poster.jpg?fit=691%2C1024&ssl=1",
  "Pom Poko": "https://m.media-amazon.com/images/I/618HMjU84lL._SL1000_.jpg",
  "Whisper of the Heart": "https://m.media-amazon.com/images/I/91fFPUO3n8L._AC_SY445_.jpg",
  "Princess Mononoke": "https://m.media-amazon.com/images/I/814f6gcwaaL._AC_SL1500_.jpg",
  "My Neighbors the Yamadas": "https://m.media-amazon.com/images/I/81CbRbrnaTL._AC_SL1500_.jpg",
  "Spirited Away": "https://www.hastingsindependentpress.co.uk/wp-content/uploads/2018/09/FEAT-spiritedawayCOVER.jpg",
  "The Cat Returns": "https://m.media-amazon.com/images/I/816muwCoFsL._AC_SL1500_.jpg",
  "Howl's Moving Castle": "https://upload.wikimedia.org/wikipedia/en/a/a0/Howls-moving-castleposter.jpg",
  "Tales from Earthsea": "https://upload.wikimedia.org/wikipedia/en/e/e5/Gedo6sn.jpg",
  "Ponyo": "https://m.media-amazon.com/images/I/916M0-wgGEL._SL1500_.jpg",
  "Arrietty": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiU9YsjzM_8GxfgwUKUNorEAjYxQdKxZzsLrga-Wnx7-tsaduT4iEBEW9N80V7IsmeMhl8WTGUmNcK9mCLu9BoeKClD3qIsMcOH14mAYVIiWu9FQctS6zf3LGzVs42Or-PeOdVDAB96ELdb/s1600/cartel-arrietty-grande.jpg",
  "From Up on Poppy Hill": "https://m.media-amazon.com/images/I/812xNSA5BGL._AC_SL1500_.jpg",
  "The Wind Rises": "https://upload.wikimedia.org/wikipedia/en/a/a3/Kaze_Tachinu_poster.jpg",
    "The Tale of the Princess Kaguya": "https://m.media-amazon.com/images/I/81b1jOYMbDL._AC_SL1500_.jpg",
  "When Marnie Was There": "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/130/2025/03/24083506/vug1dvDI1tSa60Z8qjCuUE7ntkO-scaled.jpg"
};

// Puntuaciones simuladas por título
const puntuaciones = {
  "Castle in the Sky": 4.6,
  "Grave of the Fireflies": 4.9,
  "My Neighbor Totoro": 4.8,
  "Kiki's Delivery Service": 4.5,
  "Only Yesterday": 4.3,
  "Porco Rosso": 4.4,
  "Pom Poko": 4.1,
  "Whisper of the Heart": 4.6,
  "Princess Mononoke": 4.9,
  "My Neighbors the Yamadas": 4.0,
  "Spirited Away": 5.0,
  "The Cat Returns": 4.2,
  "Howl's Moving Castle": 4.7,
  "Tales from Earthsea": 3.8,
  "Ponyo": 4.4,
  "Arrietty": 4.3,
  "From Up on Poppy Hill": 4.2,
  "The Wind Rises": 4.6,
  "The Tale of the Princess Kaguya": 4.8,
  "When Marnie Was There": 4.5
};

async function cargarDetalle() {
  if (!id) {
    contenedor.innerHTML = `<p>ID de película no válido.</p>`;
    return;
  }

  try {
    const res = await fetch(`https://ghibliapi.vercel.app/films/${id}`);
    const p = await res.json();

    const titulo = p.title.trim();
    const portada = portadas[titulo] || 'https://via.placeholder.com/300x450?text=Sin+portada';
    const score = puntuaciones[titulo] || "N/A";
    const estrellas = typeof score === "number"
      ? "⭐".repeat(Math.round(score)) + ` (${score}/5)`
      : "Sin puntuación";

    contenedor.innerHTML = `
      <h2>${titulo}</h2>
      <img src="${portada}" alt="Portada de ${titulo}" class="portada" />
      <p><strong>Director:</strong> ${p.director}</p>
      <p><strong>Productor:</strong> ${p.producer}</p>
      <p><strong>Duración:</strong> ${p.running_time} min</p>
      <p><strong>Puntuación:</strong> ${estrellas}</p>
      <p><strong>Sinopsis:</strong> ${p.description}</p>
      <a href="catalogo.html" class="btn">← Volver</a>
    `;
  } catch (error) {
    contenedor.innerHTML = `<p>Error al cargar detalles. Intenta más tarde.</p>`;
    console.error('Error al consumir la API:', error);
  }
}

cargarDetalle();
