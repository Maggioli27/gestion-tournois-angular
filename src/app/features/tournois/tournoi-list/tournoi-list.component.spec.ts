import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TournoiListComponent } from './tournoi-list.component';

describe('TournoiListComponent', () => {
  let component: TournoiListComponent;
  let fixture: ComponentFixture<TournoiListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TournoiListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TournoiListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
