import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import {
  FLAGSHIP_PROJECTS,
  ProjectScreenshot,
  STANDARD_PROJECTS,
} from '../data/projects.data';

@Component({
  selector: 'app-projects',
  imports: [NgOptimizedImage],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  readonly flagshipProjects = FLAGSHIP_PROJECTS;
  readonly standardProjects = STANDARD_PROJECTS;

  readonly activeScreenshot = signal<ProjectScreenshot | null>(null);
  readonly unavailableScreenshots = signal<ReadonlySet<string>>(new Set());
  private readonly screenshotDialog = viewChild<ElementRef<HTMLDialogElement>>('screenshotDialog');

  openScreenshot(screenshot: ProjectScreenshot): void {
    this.activeScreenshot.set(screenshot);
    this.screenshotDialog()?.nativeElement.showModal();
  }

  closeScreenshot(): void {
    const dialog = this.screenshotDialog()?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
    this.activeScreenshot.set(null);
  }

  closeScreenshotOnBackdrop(event: MouseEvent): void {
    if (event.target === this.screenshotDialog()?.nativeElement) {
      this.closeScreenshot();
    }
  }

  onScreenshotDialogClose(): void {
    this.activeScreenshot.set(null);
  }

  markScreenshotUnavailable(src: string): void {
    this.unavailableScreenshots.update((unavailable) => new Set(unavailable).add(src));
  }
}
