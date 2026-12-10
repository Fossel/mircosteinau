import { BlogPost } from '../types';
import pushToDeploy from './2026-12-10-push-to-deploy-und-ai-skills.md';
import turniereImChat from './2026-12-01-turniere-per-chat-anlegen.md';

/**
 * Alle Blogposts. Neuer Post: Markdown-Datei `JJJJ-MM-TT-<slug>.md` in diesem Ordner anlegen,
 * oben importieren und hier eintragen (Skill „blogpost-schreiben“). Die Reihenfolge ist egal,
 * die Seite sortiert nach Datum.
 */
export const posts: BlogPost[] = [
  {
    slug: 'push-to-deploy-und-ai-skills',
    title: 'Wie diese Seite entsteht: Push-to-Deploy und AI Skills',
    date: '2026-12-10',
    summary:
      'Warum im Repository dieser Seite nicht nur Code liegt, sondern auch Anleitungen für Claude Code, und wie ein Push automatisch live geht.',
    tags: ['Angular', 'DevOps', 'KI'],
    body: pushToDeploy,
  },
  {
    slug: 'turniere-per-chat-anlegen',
    title: 'Turniere per Chat anlegen: ein MCP-Server für turnieronline.de',
    date: '2026-12-01',
    summary:
      'Wie KI-Assistenten über das Model Context Protocol Turniere anlegen, und was ich dabei über gute KI-Werkzeuge gelernt habe.',
    tags: ['MCP', 'KI', 'NestJS'],
    body: turniereImChat,
  },
];
