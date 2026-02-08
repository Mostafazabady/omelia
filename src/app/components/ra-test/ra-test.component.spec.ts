import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RaTestComponent } from './ra-test.component';

describe('RaTestComponent', () => {
  let component: RaTestComponent;
  let fixture: ComponentFixture<RaTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RaTestComponent]
    });
    fixture = TestBed.createComponent(RaTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
