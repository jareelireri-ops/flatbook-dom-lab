// The bookstore object
const flatbooks = {
  storeName: "Flatbooks",
  books: [
    {
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/The_Great_Gatsby_cover_1925.jpg/170px-The_Great_Gatsby_cover_1925.jpg"
    },
    {
      title: "1984",
      author: "George Orwell",
      image: "https://upload.wikimedia.org/wikipedia/en/c/c3/1984first.jpg"
    },
    {
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      image: "https://upload.wikimedia.org/wikipedia/en/7/79/To_Kill_a_Mockingbird.JPG"
    }
  ]
};

// Step 1: Update header
const storeTitle = document.getElementById("store-title");
storeTitle.textContent = `${flatbooks.storeName} - Dream Library`;

// Step 2: Grab container
const booksContainer = document.getElementById("books-container");

// Step 3: Create and append elements for each book
flatbooks.books.forEach(book => {
  // Create container div
  const bookContainer = document.createElement("div");
  bookContainer.className = "book-container";

  // Title
  const bookTitle = document.createElement("h2");
  bookTitle.className = "book-title";
  bookTitle.textContent = book.title;

  // Author
  const bookAuthor = document.createElement("p");
  bookAuthor.className = "book-author";
  bookAuthor.textContent = `Author: ${book.author}`;

  // Image
  const bookImage = document.createElement("img");
  bookImage.className = "book-image";
  bookImage.src = book.image;
  bookImage.alt = book.title;

  // Append title, author, image to container
  bookContainer.appendChild(bookTitle);
  bookContainer.appendChild(bookAuthor);
  bookContainer.appendChild(bookImage);

  // Append container to booksContainer
  booksContainer.appendChild(bookContainer);
});
