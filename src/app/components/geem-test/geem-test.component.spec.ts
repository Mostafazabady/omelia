import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeemTestComponent } from './geem-test.component';

describe('GeemTestComponent', () => {
  let component: GeemTestComponent;
  let fixture: ComponentFixture<GeemTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [GeemTestComponent]
    });
    fixture = TestBed.createComponent(GeemTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
