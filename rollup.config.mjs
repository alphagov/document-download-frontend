import { nodeResolve } from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import { copy } from '@web/rollup-plugin-copy';
import styles from "rollup-plugin-styler";

const paths = {
  src: 'app/assets/',
  dist: 'app/static/',
  npm: 'node_modules/',
  govuk_frontend: 'node_modules/govuk-frontend/dist/govuk/',
};

export default [
  // ESM compilation and copy static assets
  {
    input: paths.src + 'javascripts/main.mjs',
    output: {
      dir: paths.dist,
      entryFileNames: 'javascripts/main.js',
      format: 'es',
      sourcemap: true
    },
    plugins: [
      nodeResolve(),
      terser(),
      // copy images
      copy({
        rootDir: paths.src,
        patterns: 'images/**/*'
      }),
      // copy govuk-frontend static assets
      copy({
        rootDir: `${paths.govuk_frontend}assets/`,
        patterns: ['images/**/*', 'fonts/**/*', 'manifest.json']
      })
    ]
  },
  // SCSS compilation
  {
    input: paths.src + 'stylesheets/main.scss',
    output: {
      dir: paths.dist + 'stylesheets/',
      assetFileNames: "[name][extname]",
    },
    plugins: [
      // https://anidetrix.github.io/rollup-plugin-styles/interfaces/types.Options.html
      styles({
        mode: "extract",
        sass: {
          includePaths: [
            paths.govuk_frontend,
            paths.npm
          ],
          silenceDeprecations: [
            "global-builtin",
            "color-functions",
            "slash-div",
            "import"
          ],
        },
        minimize: true,
        url: false,
        sourceMap: true,
      }),
    ]
  }
];
