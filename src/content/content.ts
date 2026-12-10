import { projects } from '@content/projects';
import { Project } from '@content/types';

export { profile } from '@content/profile';

export function allProjects(): Project[] {
  return projects;
}

export function featuredProjects(): Project[] {
  return projects.filter((project: Project) => project.featured);
}

export function findProject(slug: string): Project | undefined {
  return projects.find((project: Project) => project.slug === slug);
}
