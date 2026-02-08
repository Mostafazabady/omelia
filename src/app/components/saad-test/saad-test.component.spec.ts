import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaadTestComponent } from './saad-test.component';

describe('SaadTestComponent', () => {
  let component: SaadTestComponent;
  let fixture: ComponentFixture<SaadTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SaadTestComponent]
    });
    fixture = TestBed.createComponent(SaadTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
