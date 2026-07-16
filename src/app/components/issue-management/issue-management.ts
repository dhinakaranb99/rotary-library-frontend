import { Component, OnInit } from '@angular/core';
import { Library } from '../../services/library';

@Component({
  selector: 'app-issue-management',
  standalone: false,
  templateUrl: './issue-management.html',
  styleUrl: './issue-management.css',
})
export class IssueManagement implements OnInit {
  issues: any[] = [];
  booksList: any[] = [];
  membersList: any[] = [];

  // Form payload bound cleanly to our structural template dropdown selectors
  newIssue = {
    bookId: null as number | null,
    memberId: null as number | null,
    dueDate: ''
  };

  constructor(private libraryService: Library) { }

  ngOnInit(): void {
    this.loadIssues();
    this.loadDropdownData();
  }

  loadIssues() {
    this.libraryService.getIssues().subscribe(data => {
      this.issues = data;
    });
  }

  loadDropdownData() {
    this.libraryService.getBooks().subscribe(data => this.booksList = data);
    this.libraryService.getMembers().subscribe(data => this.membersList = data);
  }

  issueBookSubmit() {
    if (!this.newIssue.bookId || !this.newIssue.memberId) {
      alert('Please select both a book and a member.');
      return;
    }

    this.libraryService.issueBook(this.newIssue.bookId, this.newIssue.memberId).subscribe({
      next: () => {
        alert('Book issued successfully!');
        this.loadIssues();
        this.newIssue = { bookId: null, memberId: null, dueDate: '' };
      },
      // ⚠️ UPDATED: This will tell us the EXACT database/server error code in an alert!
      error: (err) => {
        console.error(err);
        alert('API Error: ' + (err.error || err.message || 'Failed to process transaction.'));
      }
    });
  }

  returnBook(issueId: number) {
    this.libraryService.returnBook(issueId).subscribe({
      next: (res) => {
        // Updated text message representation string array structure from $ to INR currency symbol
        alert(`Book returned! Fine calculated: ₹${res.fine || 0.00}`);
        this.loadIssues();
      },
      error: (err) => alert(err.error || 'Failed to return book')
    });
  }
}