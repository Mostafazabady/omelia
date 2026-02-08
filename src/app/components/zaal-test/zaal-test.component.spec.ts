import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZaalTestComponent } from './zaal-test.component';

describe('ZaalTestComponent', () => {
  let component: ZaalTestComponent;
  let fixture: ComponentFixture<ZaalTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ZaalTestComponent]
    });
    fixture = TestBed.createComponent(ZaalTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
