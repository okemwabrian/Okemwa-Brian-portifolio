import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Projects } from './projects';

describe('Projects', () => {
  let component: Projects;
  let fixture: ComponentFixture<Projects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(Projects);
    component = fixture.componentInstance;
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders all 5 projects and 16 screenshot tiles', () => {
    expect(fixture.nativeElement.querySelectorAll('.project-card')).toHaveLength(5);
    expect(fixture.nativeElement.querySelectorAll('.gallery-tile')).toHaveLength(16);
  });

  it('filters projects by category using signals', () => {
    component.setCategory('Backend & Systems');
    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll('.project-card');
    expect(cards).toHaveLength(1);
    expect(cards[0].textContent).toContain('EventPulse');

    component.setCategory('Mobile');
    fixture.detectChanges();

    const mobileCards = fixture.nativeElement.querySelectorAll('.project-card');
    expect(mobileCards).toHaveLength(1);
    expect(mobileCards[0].textContent).toContain('Kazi Connect');
  });

  it('renders SokoChap with backend and frontend links', () => {
    const sokoCard = fixture.nativeElement.querySelector('[data-slug="sokochap"]') as HTMLElement;
    expect(sokoCard).toBeTruthy();
    expect(sokoCard.querySelector('.btn-primary')?.getAttribute('href'))
      .toBe('https://github.com/okemwabrian/e-Commerce_shop');
    expect(sokoCard.querySelector('.btn-secondary')?.getAttribute('href'))
      .toBe('https://github.com/okemwabrian/shop-frontend');
  });
});
