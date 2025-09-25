import { ComponentFixture, TestBed } from '@angular/core/testing';

import { heroComponent } from './hero.component';

describe('heroComponent', () => {
  let component: heroComponent;
  let fixture: ComponentFixture<heroComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [heroComponent]
    });
    fixture = TestBed.createComponent(heroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
