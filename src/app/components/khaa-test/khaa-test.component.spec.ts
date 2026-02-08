import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KhaaTestComponent } from './khaa-test.component';

describe('KhaaTestComponent', () => {
  let component: KhaaTestComponent;
  let fixture: ComponentFixture<KhaaTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [KhaaTestComponent]
    });
    fixture = TestBed.createComponent(KhaaTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
