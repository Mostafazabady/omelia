import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterACaseComponent } from './register-a-case.component';

describe('RegisterACaseComponent', () => {
  let component: RegisterACaseComponent;
  let fixture: ComponentFixture<RegisterACaseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RegisterACaseComponent]
    });
    fixture = TestBed.createComponent(RegisterACaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
