import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LispResultComponent } from './lisp-result.component';

describe('LispResultComponent', () => {
  let component: LispResultComponent;
  let fixture: ComponentFixture<LispResultComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [LispResultComponent]
    });
    fixture = TestBed.createComponent(LispResultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
