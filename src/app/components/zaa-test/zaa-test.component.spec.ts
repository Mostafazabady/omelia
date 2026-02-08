import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZaaTestComponent } from './zaa-test.component';

describe('ZaaTestComponent', () => {
  let component: ZaaTestComponent;
  let fixture: ComponentFixture<ZaaTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ZaaTestComponent]
    });
    fixture = TestBed.createComponent(ZaaTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
