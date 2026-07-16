import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // Add this
import { HttpClientModule } from '@angular/common/http'; 
import { App } from './app';
import { BookManagement } from './components/book-management/book-management';
import { IssueManagement } from './components/issue-management/issue-management';

@NgModule({
  declarations: [
    App,
    BookManagement,
    IssueManagement
  ],
  imports: [
    BrowserModule,
    FormsModule,        // Add this
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
