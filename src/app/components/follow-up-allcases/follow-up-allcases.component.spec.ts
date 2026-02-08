import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FollowUpAllcasesComponent } from './follow-up-allcases.component';

describe('FollowUpAllcasesComponent', () => {
  let component: FollowUpAllcasesComponent;
  let fixture: ComponentFixture<FollowUpAllcasesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FollowUpAllcasesComponent]
    });
    fixture = TestBed.createComponent(FollowUpAllcasesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
