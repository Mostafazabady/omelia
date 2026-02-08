import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerifyYourAccoutComponent } from './verify-your-accout.component';

describe('VerifyYourAccoutComponent', () => {
  let component: VerifyYourAccoutComponent;
  let fixture: ComponentFixture<VerifyYourAccoutComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [VerifyYourAccoutComponent]
    });
    fixture = TestBed.createComponent(VerifyYourAccoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
