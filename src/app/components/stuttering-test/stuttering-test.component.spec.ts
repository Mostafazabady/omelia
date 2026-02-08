import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StutteringTestComponent } from './stuttering-test.component';

describe('StutteringTestComponent', () => {
  let component: StutteringTestComponent;
  let fixture: ComponentFixture<StutteringTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [StutteringTestComponent]
    });
    fixture = TestBed.createComponent(StutteringTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
