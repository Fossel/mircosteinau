import { Component, inject } from '@angular/core';
import { sortedPosts } from '../../../content/content';
import { BlogPost } from '../../../content/types';
import { PostList } from '../../shared/post-list';
import { SeoService } from '../../shared/seo.service';

@Component({
  selector: 'ms-blog',
  imports: [PostList],
  template: `
    <header>
      <p class="font-mono text-sm text-emerald-400">// blog</p>
      <h1 class="mt-1 text-4xl font-extrabold tracking-tight text-white">Blog</h1>
      <p class="mt-4 max-w-2xl text-lg text-slate-400">
        Notizen aus der Entwicklung: Angular, Node.js, Deployment und KI im Alltag.
      </p>
    </header>
    <div class="mt-6">
      <ms-post-list [posts]="posts" />
    </div>
  `,
})
export class Blog {
  protected readonly posts: BlogPost[] = sortedPosts();

  constructor() {
    inject(SeoService).set({
      title: 'Blog',
      description: 'Beiträge von Mirco Steinau über Angular, Node.js, Deployment und KI.',
      path: '/blog',
    });
  }
}
