import { ComponentFixture, TestBed } from '@angular/core/testing';

import { El3enTestComponent } from './el3en-test.component';

describe('El3enTestComponent', () => {
  let component: El3enTestComponent;
  let fixture: ComponentFixture<El3enTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [El3enTestComponent]
    });
    fixture = TestBed.createComponent(El3enTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
