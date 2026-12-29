import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Project, ProjectCategory, ProjectScreenshot, ProjectService } from '../services/project.service';

export type FilterCategory = 'All' | ProjectCategory;

interface LightboxState {
  projectTitle: string;
  screenshots: ProjectScreenshot[];
  index: number;
}

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  private readonly projectService = inject(ProjectService);
  private readonly screenshotDialog = viewChild<ElementRef<HTMLDialogElement>>('screenshotDialog');

  readonly categories: FilterCategory[] = ['All', 'Backend & Systems', 'Full-Stack', 'Mobile'];
  readonly selectedCategory = signal<FilterCategory>('All');
  readonly projects = toSignal(this.projectService.getProjects(), { initialValue: [] });

  readonly filteredProjects = computed(() => {
    const category = this.selectedCategory();
    const all = this.projects();
    return category === 'All' ? all : all.filter((project) => project.category === category);
  });

  readonly lightbox = signal<LightboxState | null>(null);
  readonly unavailableImages = signal<ReadonlySet<string>>(new Set());

  readonly activeScreenshot = computed(() => {
    const state = this.lightbox();
    if (!state || state.screenshots.length === 0) {
      return null;
    }
    return state.screenshots[state.index] ?? null;
  });

  setCategory(category: FilterCategory): void {
    this.selectedCategory.set(category);
  }

  openLightbox(project: Project, index: number): void {
    if (!project.screenshots.length) {
      return;
    }
    this.lightbox.set({
      projectTitle: project.title,
      screenshots: project.screenshots,
      index,
    });
    this.screenshotDialog()?.nativeElement.showModal();
  }

  prevScreenshot(): void {
    this.lightbox.update((state) => {
      if (!state || state.screenshots.length < 2) {
        return state;
      }
      const index = (state.index - 1 + state.screenshots.length) % state.screenshots.length;
      return { ...state, index };
    });
  }

  nextScreenshot(): void {
    this.lightbox.update((state) => {
      if (!state || state.screenshots.length < 2) {
        return state;
      }
      const index = (state.index + 1) % state.screenshots.length;
      return { ...state, index };
    });
  }

  closeLightbox(): void {
    const dialog = this.screenshotDialog()?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
    this.lightbox.set(null);
  }

  closeOnBackdrop(event: MouseEvent): void {
    if (event.target === this.screenshotDialog()?.nativeElement) {
      this.closeLightbox();
    }
  }

  onDialogClose(): void {
    this.lightbox.set(null);
  }

  markImageUnavailable(src: string): void {
    this.unavailableImages.update((prev) => new Set(prev).add(src));
  }
}
