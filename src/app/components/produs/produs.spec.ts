import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Produs } from './produs';

describe('Produs', () => {
  let component: Produs;
  let fixture: ComponentFixture<Produs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Produs],
    }).compileComponents();

    fixture = TestBed.createComponent(Produs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
