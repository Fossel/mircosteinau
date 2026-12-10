---
name: blogpost-schreiben
description: Schreibt einen neuen Blogpost für mircosteinau.de oder überarbeitet einen bestehenden (Markdown-Datei + Eintrag in src/content/blog/posts.ts). Verwenden, wenn Mirco über ein Thema bloggen, einen Artikel entwerfen oder einen Post ändern will.
---

# Blogpost schreiben

## 1. Thema klären

Frag, falls unklar: Worum geht es, für wen ist der Text (Entwickler, Vereine, allgemein), gibt
es Material (Repo, PR, Notizen, Changelog)? **Eine Frage pro Nachricht.** Hat Mirco Material
genannt, lies es zuerst und frag danach nur noch, was fehlt.

## 2. Schreiben

Stil: Mircos Stimme, Ich-Form, du-Ansprache, Deutsch, locker aber fachlich korrekt. Kurze
Absätze, `##`-Zwischenüberschriften, Codeblöcke mit Sprache (```ts). Keine Floskeln, keine
erfundenen Zahlen oder Erlebnisse. Länge meist 400–1000 Wörter. Kein `# H1` im Text, der Titel
kommt aus dem Verzeichnis.

Zeig Mirco vor dem Anlegen Titel, Zusammenfassung und Gliederung, bei längeren Posts den Entwurf.

## 3. Anlegen

1. Datei `src/content/blog/JJJJ-MM-TT-<slug>.md` mit dem Markdown-Text.
2. In `src/content/blog/posts.ts`:
   - `import meinText from './JJJJ-MM-TT-<slug>.md';`
   - Eintrag im Array `posts`:

   ```ts
   {
     slug: '<slug>',            // Kleinbuchstaben und Bindestriche, eindeutig, nie mehr ändern
     title: '…',
     date: 'JJJJ-MM-TT',        // Veröffentlichungsdatum
     summary: '…',              // 1–2 Sätze, erscheint in Listen und als Meta-Description
     tags: ['Angular', '…'],
     body: meinText,
   },
   ```

Die Seite sortiert automatisch nach Datum. Prerendering und `sitemap.xml` übernehmen den Post
ohne weitere Schritte.

## 4. Prüfen und abschließen

```bash
npm run format
npm run verify
```

Branch `feature/blog-<slug>`, Commit „Blogpost: <Titel>“, Pull Request nach `main`. Nach Mircos
Merge ist der Post automatisch live unter `https://mircosteinau.de/blog/<slug>`.
