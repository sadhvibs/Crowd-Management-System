import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DemographicChart } from './demographic-chart';

describe('DemographicChart', () => {
  let component: DemographicChart;
  let fixture: ComponentFixture<DemographicChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemographicChart],
    }).compileComponents();

    fixture = TestBed.createComponent(DemographicChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
