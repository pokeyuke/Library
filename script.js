const myLibrary = [];
const showBtn = document.getElementById("add-book")
const main = document.getElementById("main")
const trigger = document.getElementById("trigger")
const cancel = document.getElementById("cancel")
const dialog = document.getElementById("new-book")
const wrapper = document.querySelector(".wrapper")
const bookForm = document.getElementById("book-form")

// form fields
const formTitle = document.getElementById("title")
const formAuthor = document.getElementById("author")
const formPages = document.getElementById("pages")
const formRead = document.getElementById("read") 


trigger.addEventListener("click", () => showLoginDialog(true))
cancel.addEventListener("click", () => showLoginDialog(false))

showBtn.addEventListener("click", bookDisplay)

class Book {
  constructor(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
  }

  info() {
    if (this.read) {
      return `The ${this.title} by ${this.author}, ${this.pages} read`;
    } else {
      return `The ${this.title} by ${this.author}, ${this.pages} not read yet`;
    }
  }

  toggleRead() {
    this.read = !this.read;
  }
}



function addBookToLibrary(title, author, pages, read){
    const newBook = new Book(title, author, pages, read)
    myLibrary.push(newBook)
}

  addBookToLibrary("1984", "George Orwell", 300, true);
  addBookToLibrary("Animal Farm", "George Orwell", 200, true);
  addBookToLibrary("Norwegian Woods", "Haruki Mukarami", 400, false);






function bookDisplay(){
    main.innerHTML = ""; 
    
    myLibrary.forEach(book => {
        const bookCard = document.createElement("div"); 
        bookCard.innerHTML = `
            <h3>${book.title}</h3>
            <p>Author: ${book.author}</p>
            <p>Pages: ${book.pages}</p>
            <p>Status: ${book.read ? 'Read' : 'Not Read'}</p>
            <button class="delete-btn" data-id="${book.id}">Delete</button>
            <button class="read-status" data-id="${book.id}" >Read?</button>
        `;
        bookCard.classList.add("cards")
        main.appendChild(bookCard); 
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const bookId = e.target.getAttribute('data-id');
        removeBook(bookId);
    });
});

document.querySelectorAll('.read-status').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const bookId = e.target.getAttribute('data-id');
        const book = myLibrary.find(book => book.id === bookId);
        if (book) {
            book.toggleRead(); 
            bookDisplay();
        }
    });
});



}

const showLoginDialog = (show) => show ? dialog.showModal() : dialog.close()

dialog.addEventListener("click", (e) => !wrapper.contains(e.target) && dialog.close())



bookForm.addEventListener("submit", function (e) {
    e.preventDefault();
    
    formTitle.setCustomValidity("");
    formAuthor.setCustomValidity("");
    formPages.setCustomValidity("");

    if (formTitle.value.trim() === "") {
    formTitle.setCustomValidity("The title must be filled.");
    }

    if (formAuthor.value.trim() === "") {
      formAuthor.setCustomValidity("The author must be filled.");
    }

    if (formPages.value.trim() === "") {
      formPages.setCustomValidity("The pages field must be filled.");
    } else if (isNaN(formPages.value.trim())) {
      formPages.setCustomValidity("The pages field must be a number.");
    }

    if (!bookForm.checkValidity()) {
    e.preventDefault();
    bookForm.reportValidity(); // automatically shows the first invalid input message
    return;
  }



    const title = bookForm.title.value.trim();
    const author = bookForm.author.value.trim();
    const pages = parseInt(bookForm.pages.value.trim());
    const read = bookForm.read.checked;

        
    addBookToLibrary(title, author, pages, read);
    bookDisplay(); 
    bookForm.reset(); 
    dialog.close(); 
});



function removeBook(id) {
    const index = myLibrary.findIndex(book => book.id === id);
    if (index !== -1) {
        myLibrary.splice(index, 1);
        bookDisplay(); 
    }
}

