import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StutteringResultComponent } from './stuttering-result.component';

describe('StutteringResultComponent', () => {
  let component: StutteringResultComponent;
  let fixture: ComponentFixture<StutteringResultComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [StutteringResultComponent]
    });
    fixture = TestBed.createComponent(StutteringResultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
