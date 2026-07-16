import { Component, OnInit } from '@angular/core';
import { Library } from './services/library';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit {
  isLoggedIn = false;
  userRole = '';
  currentTab = 'books'; // Tracks the active dashboard screen
  loginMessage = ''; // Custom pop-up message container
  credentials = { username: '' as string, password: '' as string };

  // --- MEMBER & USER SYSTEM OPERATIONS DATA STORAGE ---
  membersList: any[] = [];
  globalUsersList: any[] = [];
  
  newMember = { name: '', email: '', phone: '' };
  newUserPayload = { username: '', password: '', role: 'Librarian' };
  showPassword = false;

  constructor(private libraryService: Library) {}

  ngOnInit() {
    const token = localStorage.getItem('jwt_token');
    if (token) {
      this.isLoggedIn = true;
      this.userRole = localStorage.getItem('user_role') || '';
      // Fetch default active view elements
      this.loadMembers();
    }
  }

  loginSubmit() {
  this.libraryService.login(this.credentials).subscribe({
    next: (res: any) => {
      localStorage.setItem('jwt_token', res.token);
      localStorage.setItem('user_role', res.role);
      this.isLoggedIn = true;
      this.userRole = res.role;
      this.loadMembers();
      
      // Fetch the customized alert layout text setup directly saved on your backend DB context tables
      this.libraryService.getSystemNotification().subscribe({
        next: (notifyRes: any) => {
          this.loginMessage = notifyRes.messageText || 'Welcome back to the dashboard portal!';
        },
        error: () => {
          this.loginMessage = 'Login Successful! Welcome to Rotary Dashboard.'; // Fallback tracking parameter
        }
      });
      
      setTimeout(() => {
        this.loginMessage = '';
      }, 4000);
    },
    error: () => alert('Invalid credentials!')
  });
}

  switchTab(tabName: string) {
    this.currentTab = tabName;
    if (tabName === 'members') {
      this.loadMembers();
    }
    if (tabName === 'users' && this.userRole === 'Admin') {
      this.loadSystemUsers();
    }
  }

  // --- REGISTER MEMBER SEPARATE SCREEN ACTIONS (Point 3) ---
  loadMembers() {
    this.libraryService.getMembers().subscribe({
      next: (data) => {
        this.membersList = data.map((m: any) => ({ ...m, isEditing: false }));
      },
      error: () => console.error('Failed to sync directory parameters.')
    });
  }

  saveMemberSubmit() {
    if (!this.newMember.name || !this.newMember.email || !this.newMember.phone) {
      alert('Please fill out all registration fields.');
      return;
    }

    // Strict front-end sweep check checking matching properties to block duplicate persistence
    const isDuplicate = this.membersList.some(m => 
      (m.email && m.email.toLowerCase() === this.newMember.email.toLowerCase()) || 
      (m.phone && m.phone === this.newMember.phone)
    );

    if (isDuplicate) {
      alert("Validation Alert: A member record already contains this matching Email address or Phone number!");
      return;
    }

    this.libraryService.addMember(this.newMember).subscribe({
      next: () => {
        alert('Member registered successfully!');
        this.loadMembers();
        this.newMember = { name: '', email: '', phone: '' };
      },
      error: (err) => alert(err.error || 'Failed to register member.')
    });
  }

  updateMemberSubmit(member: any) {
    this.libraryService.updateMember(member.id, member).subscribe({
      next: () => {
        alert('Member profile tracking details synced.');
        member.isEditing = false;
        this.loadMembers();
      },
      error: (err) => alert(err.error || 'Update tracking sequence rejected.')
    });
  }

  deleteMemberClick(id: number) {
    if (confirm('Are you sure you want to completely remove this membership record?')) {
      this.libraryService.deleteMember(id).subscribe({
        next: () => this.loadMembers(),
        error: (err) => alert(err.error || 'Unable to drop membership identity record.')
      });
    }
  }

  // --- USER CREATION FORM MANAGEMENT (Point 5) ---
  loadSystemUsers() {
    this.libraryService.getSystemUsers().subscribe({
      next: (data) => this.globalUsersList = data,
      error: () => console.error('Unable to fetch security access records.')
    });
  }

  createUserSubmit() {
    if (!this.newUserPayload.username || !this.newUserPayload.password) {
      alert('Please fill out all user authentication fields.');
      return;
    }

    this.libraryService.createSystemUser(this.newUserPayload).subscribe({
      next: () => {
        alert('User added to application state registry successfully!');
        this.loadSystemUsers();
        this.newUserPayload = { username: '', password: '', role: 'Librarian' };
      },
      error: (err) => alert(err.error || 'Failed to sync identity profile.')
    });
  }

  deleteUserClick(id: number) {
    if (confirm("Are you sure you want to remove this operator account?")) {
      this.libraryService.deleteSystemUser(id).subscribe({
        next: () => this.loadSystemUsers(),
        error: (err) => alert(err.error || 'Failed to clean operator index.')
      });
    }
  }
  
  logout() {
    localStorage.clear();
    this.isLoggedIn = false;
    window.location.reload();
  }
}