import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaamTestComponent } from './laam-test.component';

describe('LaamTestComponent', () => {
  let component: LaamTestComponent;
  let fixture: ComponentFixture<LaamTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [LaamTestComponent]
    });
    fixture = TestBed.createComponent(LaamTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
