import { fileURLToPath } from 'node:url';
import { defineConfig, mergeConfig } from 'vite';
import e2eConfig from './vite.e2e.config';

// The e2e fixtures as a static site for the browser tests (playwright.config.ts builds and serves it). The development server
// sends every module of the library as a request of its own, on every page a test opens; the built stands are one script and one
// style sheet, and the same tests take about half the time.
//
// Not lowered and not minified: the engines get the code and the CSS of the library as they are written, and an error in a
// report names a real function. It has to be built with NODE_ENV=development and `--mode development`, or the library takes the
// build for production and keeps silent about a wrong prop (`isProduction`); e2e/stand-build.spec.ts checks that.
const port = Number(process.env.E2E_PORT ?? 4174);

export default mergeConfig(
  e2eConfig,
  defineConfig({
    build: {
      target: 'esnext',
      minify: false,
      // A folder for every port: two runs of one working copy do not replace the stands under each other.
      outDir: fileURLToPath(new URL(`./tmp/stands/${port}`, import.meta.url)),
      emptyOutDir: true,
      // One script of all the stands is over the limit of the warning by design.
      chunkSizeWarningLimit: 10_000
    },
    preview: { port, strictPort: true }
  })
);
