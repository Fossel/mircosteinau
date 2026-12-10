// Markdown-Dateien werden beim Build als Text eingebunden (angular.json → "loader": { ".md": "text" }).
declare module '*.md' {
  const content: string;
  export default content;
}
