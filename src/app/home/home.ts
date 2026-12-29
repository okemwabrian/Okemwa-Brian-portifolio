import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ProjectService } from '../services/project.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly projectService = inject(ProjectService);

  readonly featuredProjects = toSignal(
    this.projectService.getProjects().pipe(
      map((projects) => projects.filter((p) => p.featured).slice(0, 2))
    ),
    { initialValue: [] }
  );
}
