import { posts } from './blog/posts';
import { projects } from './projects';
import { BlogPost, Project } from './types';

export { profile } from './profile';

/** Blogposts, neueste zuerst. */
export function sortedPosts(): BlogPost[] {
  return [...posts].sort((a: BlogPost, b: BlogPost) => b.date.localeCompare(a.date));
}

export function findPost(slug: string): BlogPost | undefined {
  return posts.find((post: BlogPost) => post.slug === slug);
}

export function allProjects(): Project[] {
  return projects;
}

export function featuredProjects(): Project[] {
  return projects.filter((project: Project) => project.featured);
}

export function findProject(slug: string): Project | undefined {
  return projects.find((project: Project) => project.slug === slug);
}
