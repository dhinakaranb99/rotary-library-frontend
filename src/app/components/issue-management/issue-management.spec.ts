import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IssueManagement } from './issue-management';

describe('IssueManagement', () => {
  let component: IssueManagement;
  let fixture: ComponentFixture<IssueManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IssueManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IssueManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
