import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaafTestComponent } from './caaf-test.component';

describe('CaafTestComponent', () => {
  let component: CaafTestComponent;
  let fixture: ComponentFixture<CaafTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CaafTestComponent]
    });
    fixture = TestBed.createComponent(CaafTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
