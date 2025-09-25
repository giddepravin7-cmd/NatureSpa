import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Herosection3Component } from './herosection3.component';

describe('Herosection3Component', () => {
  let component: Herosection3Component;
  let fixture: ComponentFixture<Herosection3Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Herosection3Component]
    });
    fixture = TestBed.createComponent(Herosection3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
