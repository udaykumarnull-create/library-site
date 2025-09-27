const booksList = document.getElementById('booksList');

// Load books from local storage
let books = JSON.parse(localStorage.getItem('books')) || [];
renderBooks();

function renderBooks() {
    booksList.innerHTML = '';
    books.forEach((book, index) => {
        const li = document.createElement('li');
        li.textContent = `${book.title} by ${book.author}`;
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.onclick = () => deleteBook(index);
        li.appendChild(delBtn);
        booksList.appendChild(li);
    });
}

function addBook() {
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    if (title && author) {
        books.push({ title, author });
        localStorage.setItem('books', JSON.stringify(books));
        renderBooks();
        document.getElementById('title').value = '';
        document.getElementById('author').value = '';
    }
}

function deleteBook(index) {
    books.splice(index, 1);
    localStorage.setItem('books', JSON.stringify(books));
    renderBooks();
}
