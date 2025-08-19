import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreationMembreComponent } from './creation-membre.component';

describe('CreationMembreComponent', () => {
  let component: CreationMembreComponent;
  let fixture: ComponentFixture<CreationMembreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreationMembreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreationMembreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
