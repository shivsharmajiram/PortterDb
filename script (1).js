const BASE_URL = "https://api.potterdb.com";

function createMovieCard({ author, cover, title, pages, release_date }) {
  const movieCard = document.createElement("div");
  movieCard.classList.add("movie-card");

  // cover image
  const movieCover = document.createElement("img");
  movieCover.classList.add("movie-cover");
  movieCover.src = cover;
  movieCover.alt = title + "'s cover image";
  movieCard.appendChild(movieCover);

  // title
  const movieTitle = document.createElement("h3");
  movieTitle.classList.add("movie-title");
  movieTitle.innerText = title;
  movieCard.appendChild(movieTitle);

  // content
  const movieContent = document.createElement("ul");
  movieTitle.classList.add("movie-content");

  //   release data
  const releaseDateLi = document.createElement("li");
  releaseDateLi.innerText = release_date;
  movieContent.appendChild(releaseDateLi);
  //   pages count
  const pagesLi = document.createElement("li");
  pagesLi.innerText = pages;
  movieContent.appendChild(pagesLi);
  //   author
  const authorLi = document.createElement("li");
  authorLi.innerText = author;
  movieContent.appendChild(authorLi);

  movieCard.appendChild(movieContent);

  //   btn
  const redirectionBtn = document.createElement("button");
  redirectionBtn.classList.add("redirection-btn");
  redirectionBtn.innerHTML = "View Book";
  movieCard.appendChild(redirectionBtn);

  document.getElementById("section-container").appendChild(movieCard);
}

(async function getBooksData() {
  let booksData = await fetch(BASE_URL + "/v1/books");
  booksData = await booksData.json();

  //   const data = (await (await fetch(BASE_URL + "/v1/books")).json());
  console.log(booksData.data); //array of objects
  console.log(booksData.links); // object - self, current
  console.log(booksData.meta); // object - copyright, generated_at, pagination

  booksData.data.forEach((book) => {
    const { author, cover, title, pages, release_date } = book.attributes;

    createMovieCard({ author, cover, title, pages, release_date });
  });
})();//alg se call nhi krna pdega yhi call ho jayega 

// booksData.data[0].attributes = {author,cover,title,releaseDate, pages}
