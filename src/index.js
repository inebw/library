import "./styles.css";

const myLibrary = [];
let count = 0;

class Book {
    constructor (name, author, pages, read) {
        this.name = name;
        this.author = author;
        this.pages = pages;
        this.read = read ? 'Read' : "Not read yet!";
        this.readStatus = read ? 'Mark unread' : 'Mark as read';
    }
}

function addBookToLibrary() {
    for (i=count;i<myLibrary.length;i++) {
        const newBook = document.querySelector('.dummy').cloneNode(true);
        newBook.childNodes[1].textContent = myLibrary[i].name;
        newBook.childNodes[3].textContent = myLibrary[i].author;
        newBook.childNodes[5].childNodes[1].textContent = myLibrary[i].pages;
        newBook.childNodes[7].textContent = myLibrary[i].read;
        newBook.childNodes[13].textContent = myLibrary[i].readStatus;
        newBook.classList.remove('dummy')
        allBooks.insertBefore(newBook, addButton);
        count += 1
    }
}


const allBooks = document.querySelector('.books');
const addButton = document.querySelector('.add-button');
const addNewBook = document.querySelector('.add-new-book');
const dialog = document.querySelector('#dialog');
const confirmButton = document.querySelector('.confirm');
const cancelButton = document.querySelector('#cancel');
const form = document.querySelector('form');

const formName = document.querySelector('#name-label');
const formAuthor = document.querySelector('#author-label');
const formPages = document.querySelector('#pages-label');
const fomrRead = document.querySelector('input[name="read"]');


addNewBook.addEventListener('click', ()=> {
    dialog.showModal();
})

form.addEventListener('submit', (event) => {
    const tempName = formName.value;
    const tempAuthor = formAuthor.value;
    const tempPages = formPages.value;
    const tempRead = fomrRead.value == 'yes' ? true : false;

    const dummyBook = new Book(tempName, tempAuthor, tempPages, tempRead);
    myLibrary.push(dummyBook);
    dialog.close();
})

cancelButton.addEventListener('click', () => {
    dialog.close('cancel');
})

dialog.addEventListener('close', (e) => {
    if (dialog.returnValue == 'close') return
    formName.value = "";
    formAuthor.value = "";
    formPages.value = "";
    fomrRead.value = "";
    addBookToLibrary();
})

document.body.addEventListener('click', (e) => {
    if (e.target.id== 'remove-button') {
        e.target.parentElement.remove();
    }

    if (e.target.id == 'read-status-button') {
        const curr = e.target.textContent;
        if (curr=='Mark unread') {
            e.target.textContent = 'Mark as Read';
            e.target.parentElement.childNodes[7].textContent = 'Not read Yet';
        } else {
            e.target.textContent = 'Mark unread';
            e.target.parentElement.childNodes[7].textContent = 'Read';
        }
    }
});