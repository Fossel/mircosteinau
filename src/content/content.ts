import { projects } from './projects';
import { Project } from './types';

export { profile } from './profile';

export function allProjects(): Project[] {
  return projects;
}

export function featuredProjects(): Project[] {
  return projects.filter((project: Project) => project.featured);
}

export function findProject(slug: string): Project | undefined {
  return projects.find((project: Project) => project.slug === slug);
}
