import { Component, OnInit } from '@angular/core';
import { Library } from '../../services/library';

@Component({
  selector: 'app-book-management',
  templateUrl: './book-management.html', // ⚠️ Fixed: Matches the file name 'book-management.html' perfectly!
  standalone: false
})
export class BookManagement implements OnInit {
  booksList: any[] = [];
  newBook = { title: '', author: '', isbn: '' };

  constructor(private libraryService: Library) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks() {
    this.libraryService.getBooks().subscribe({
      next: (data) => {
        this.booksList = data.map((b: any) => ({ ...b, isEditing: false }));
      },
      error: (err) => console.error('Failed to load books catalog', err)
    });
  }

  addBookSubmit() {
    if (!this.newBook.title || !this.newBook.author || !this.newBook.isbn) {
      alert('Please fill out all book registration details.');
      return;
    }
    this.libraryService.addBook(this.newBook).subscribe({
      next: () => {
        alert('Asset registered successfully!');
        this.loadBooks();
        this.newBook = { title: '', author: '', isbn: '' };
      },
      error: (err) => alert(err.error || 'Failed to save book asset.')
    });
  }

  updateBookSubmit(book: any) {
    this.libraryService.updateBook(book.id, book).subscribe({
      next: () => {
        alert('Book catalog record updated.');
        book.isEditing = false;
        this.loadBooks();
      },
      error: (err) => alert(err.error || 'Failed to update book asset.')
    });
  }

  deleteBookClick(id: number) {
    if (confirm('Are you sure you want to delete this book record?')) {
      this.libraryService.deleteBook(id).subscribe({
        next: () => {
          this.loadBooks();
        },
        error: (err) => alert(err.error || 'Failed to delete book asset.')
      });
    }
  }
}