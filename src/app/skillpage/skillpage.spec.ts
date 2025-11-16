import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Skillpage } from './skillpage';

describe('Skillpage', () => {
  let component: Skillpage;
  let fixture: ComponentFixture<Skillpage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Skillpage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Skillpage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
