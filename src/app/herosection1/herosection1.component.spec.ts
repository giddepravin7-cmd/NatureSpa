import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Herosection1Component } from './herosection1.component';

describe('Herosection1Component', () => {
  let component: Herosection1Component;
  let fixture: ComponentFixture<Herosection1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Herosection1Component]
    });
    fixture = TestBed.createComponent(Herosection1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
