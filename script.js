const API_KEY = "fcd616ff";

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const moviesDiv = document.getElementById("movies");
const status = document.getElementById("status");

const modal = document.getElementById("modal");
const modalData = document.getElementById("modalData");
const closeModal = document.getElementById("closeModal");

const darkToggle = document.getElementById("darkToggle");

darkToggle.onclick = () => {
    document.body.classList.toggle("dark");
};

// SEARCH MOVIES
searchBtn.onclick = async () => {
    const query = searchInput.value.trim();

    if (!query) {
        status.textContent = "Enter a movie name!";
        return;
    }

    status.textContent = "Loading...";
    moviesDiv.innerHTML = "";

    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);
    const data = await res.json();

    if (data.Response === "False") {
        status.textContent = data.Error;
        return;
    }

    status.textContent = "";
    displayMovies(data.Search);
};

// DISPLAY MOVIES
function displayMovies(movies) {
    moviesDiv.innerHTML = "";

    movies.forEach(movie => {
        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300"}">
            <h3>${movie.Title}</h3>
            <p>${movie.Year}</p>
            <button onclick="getDetails('${movie.imdbID}')">Details</button>
        `;

        moviesDiv.appendChild(div);
    });
}

// GET DETAILS
async function getDetails(id) {
    modal.classList.remove("hidden");

    modalData.innerHTML = "Loading...";

    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`);
    const movie = await res.json();

    modalData.innerHTML = `
        <h2>${movie.Title}</h2>
        <img src="${movie.Poster}">
        <p><b>Genre:</b> ${movie.Genre}</p>
        <p><b>Plot:</b> ${movie.Plot}</p>
        <p><b>Actors:</b> ${movie.Actors}</p>
        <p><b>IMDB:</b> ${movie.imdbRating}</p>
    `;
}

// CLOSE MODAL
closeModal.onclick = () => {
    modal.classList.add("hidden");
};

window.onclick = (e) => {
    if (e.target === modal) {
        modal.classList.add("hidden");
    }
};