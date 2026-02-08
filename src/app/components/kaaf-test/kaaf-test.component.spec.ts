import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KaafTestComponent } from './kaaf-test.component';

describe('KaafTestComponent', () => {
  let component: KaafTestComponent;
  let fixture: ComponentFixture<KaafTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [KaafTestComponent]
    });
    fixture = TestBed.createComponent(KaafTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
