import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LispTestComponent } from './lisp-test.component';

describe('LispTestComponent', () => {
  let component: LispTestComponent;
  let fixture: ComponentFixture<LispTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [LispTestComponent]
    });
    fixture = TestBed.createComponent(LispTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
