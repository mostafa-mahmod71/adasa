import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Modawana } from './modawana';

describe('Modawana', () => {
  let component: Modawana;
  let fixture: ComponentFixture<Modawana>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Modawana]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Modawana);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
