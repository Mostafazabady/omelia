import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SheenTestComponent } from './sheen-test.component';

describe('SheenTestComponent', () => {
  let component: SheenTestComponent;
  let fixture: ComponentFixture<SheenTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SheenTestComponent]
    });
    fixture = TestBed.createComponent(SheenTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
