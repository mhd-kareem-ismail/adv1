class Book {
  #title;
  #author;
  #category;
  #isAvailable;

  constructor(title, author, category, isAvailable = true) {
    this.#title = title;
    this.#author = author;
    this.#category = category;
    this.#isAvailable = isAvailable;
  }

  getTitle() {
    return this.#title;
  }
  getAuthor() {
    return this.#author;
  }
  getCategory() {
    return this.#category;
  }

  isAvailable() {
    return this.#isAvailable;
  }

  setAvailability(status) {
    this.#isAvailable = status;
  }

  displayInfo() {
    return `Title: ${this.#title}, Author: ${this.#author}, Category: ${
      this.#category
    }, Available: ${this.#isAvailable}`;
  }
}

class ReferenceBook extends Book {
  #locationCode;

  constructor(title, author, category, locationCode, isAvailable = true) {
    super(title, author, category, isAvailable);
    this.#locationCode = locationCode;
  }

  getLocationCode() {
    return this.#locationCode;
  }

  displayInfo() {
    return super.displayInfo() + ` | Location Code: ${this.#locationCode}`;
  }
}

class Library {
  #books;

  constructor() {
    this.#books = [];
  }

  addBook(book) {
    this.#books.push(book);
  }
  removeBook(title) {
    this.#books = this.#books.filter((b) => b.getTitle() !== title);
  }
  searchBooks(query) {
    return this.#books.filter(
      (b) =>
        b.getTitle().toLowerCase().includes(query.toLowerCase()) ||
        b.getAuthor().toLowerCase().includes(query.toLowerCase())
    );
  }
  filterByCategory(category) {
    if (category === "all") return this.#books;
    return this.#books.filter((b) => b.getCategory() === category);
  }
  toggleAvailability(title) {
    const book = this.#books.find((b) => b.getTitle() === title);
    if (book) book.setAvailability(!book.isAvailable());
  }
  getBooks() {
    return this.#books;
  }
}

const library = new Library();
library.addBook(new Book("JavaScript Basics", "John Doe", "Programming"));
library.addBook(
  new ReferenceBook("Data Structures", "Alice Smith", "Programming", "Shelf A3")
);
library.addBook(new Book("History of Civilizations", "Tom Brown", "History"));
library.addBook(
  new ReferenceBook(
    "Encyclopedia of Science",
    "Sarah Lee",
    "Science",
    "Section B2",
    false
  )
);

const booksContainer = document.getElementById("booksContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function updateCategoryFilter() {
  const categories = [
    ...new Set(library.getBooks().map((b) => b.getCategory())),
  ];
  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}

function renderBooks(books) {
  booksContainer.innerHTML = "";
  books.forEach((book) => {
    const card = document.createElement("div");
    card.className = "book-card";

    card.innerHTML = `
      <h3>${book.getTitle()}</h3>
      <p><b>Author:</b> ${book.getAuthor()}</p>
      <p><b>Category:</b> ${book.getCategory()}</p>
      <p><b>Status:</b> ${book.isAvailable() ? "Available" : "Unavailable"}</p>
      ${
        book instanceof ReferenceBook
          ? `<p><b>Location Code:</b> ${book.getLocationCode()}</p>`
          : ""
      }
      <button class="${
        book.isAvailable() ? "" : "unavailable"
      }">Toggle Status</button>
    `;

    const btn = card.querySelector("button");
    btn.addEventListener("click", () => {
      library.toggleAvailability(book.getTitle());
      renderBooks(library.getBooks());
    });

    booksContainer.appendChild(card);
  });
}

searchInput.addEventListener("input", () => {
  const query = searchInput.value;
  const results = library.searchBooks(query);
  renderBooks(results);
});

categoryFilter.addEventListener("change", () => {
  const category = categoryFilter.value;
  const results = library.filterByCategory(category);
  renderBooks(results);
});

updateCategoryFilter();
renderBooks(library.getBooks());
