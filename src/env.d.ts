/** The list of files in public/assets, made by scripts/vite-asset-list.ts. */
declare module 'virtual:asset-files' {
  const files: string[];
  export default files;
}

/** The version (package.json) and build time, shown on the title screen. Set in vite.config.ts. */
declare const __APP_VERSION__: string;
declare const __BUILT_AT__: string;
