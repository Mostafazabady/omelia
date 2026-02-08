import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GhainTestComponent } from './ghain-test.component';

describe('GhainTestComponent', () => {
  let component: GhainTestComponent;
  let fixture: ComponentFixture<GhainTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [GhainTestComponent]
    });
    fixture = TestBed.createComponent(GhainTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
