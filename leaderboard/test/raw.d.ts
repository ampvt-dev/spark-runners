// Lets a test read a file's text with `import text from '../some/file?raw'` (vitest does the reading).
declare module '*?raw' {
  const text: string;
  export default text;
}
