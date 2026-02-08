import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FollowUpCaseComponent } from './follow-up-case.component';

describe('FollowUpCaseComponent', () => {
  let component: FollowUpCaseComponent;
  let fixture: ComponentFixture<FollowUpCaseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FollowUpCaseComponent]
    });
    fixture = TestBed.createComponent(FollowUpCaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
