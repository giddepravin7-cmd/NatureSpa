import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServicesHairComponent } from './service-hair.component';

describe('ServiceHairComponent', () => {
  let component: ServicesHairComponent;
  let fixture: ComponentFixture<ServicesHairComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ServicesHairComponent]
    });
    fixture = TestBed.createComponent(ServicesHairComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
