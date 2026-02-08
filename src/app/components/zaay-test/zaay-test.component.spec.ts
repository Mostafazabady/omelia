import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZaayTestComponent } from './zaay-test.component';

describe('ZaayTestComponent', () => {
  let component: ZaayTestComponent;
  let fixture: ComponentFixture<ZaayTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ZaayTestComponent]
    });
    fixture = TestBed.createComponent(ZaayTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
