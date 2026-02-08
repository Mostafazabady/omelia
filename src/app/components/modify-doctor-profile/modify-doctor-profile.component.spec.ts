import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifyDoctorProfileComponent } from './modify-doctor-profile.component';

describe('ModifyDoctorProfileComponent', () => {
  let component: ModifyDoctorProfileComponent;
  let fixture: ComponentFixture<ModifyDoctorProfileComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ModifyDoctorProfileComponent]
    });
    fixture = TestBed.createComponent(ModifyDoctorProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
