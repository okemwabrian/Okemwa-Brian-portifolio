import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of, shareReplay, startWith } from 'rxjs';
import { FALLBACK_PROJECTS } from '../data/projects.data';

export type ProjectCategory = 'Backend & Systems' | 'Full-Stack' | 'Mobile';

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  badge: string;
  summary: string;
  techStack: string[];
  highlights: string[];
  githubUrl: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  liveUrl?: string;
  featured: boolean;
  screenshots: ProjectScreenshot[];
}

interface ProjectsPayload {
  projects: Project[];
}

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private readonly http = inject(HttpClient);

  private readonly projects$ = this.http.get<ProjectsPayload>('/data/projects.json').pipe(
    map((payload) => (Array.isArray(payload?.projects) ? payload.projects : FALLBACK_PROJECTS)),
    catchError(() => of(FALLBACK_PROJECTS)),
    startWith(FALLBACK_PROJECTS),
    shareReplay({ bufferSize: 1, refCount: false })
  );

  getProjects(): Observable<Project[]> {
    return this.projects$;
  }
}
