import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TournoiCreationComponent } from './tournoi-creation.component';

describe('TournoiCreationComponent', () => {
  let component: TournoiCreationComponent;
  let fixture: ComponentFixture<TournoiCreationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TournoiCreationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TournoiCreationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
