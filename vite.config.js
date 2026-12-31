const { readdirSync, readFileSync } = require('node:fs');
const { join } = require('node:path');

const pages = ['index', 'shop', 'collections', 'about', 'style-guide', 'contact'];
const assets = join(__dirname, 'assets');

module.exports = {
  build: {
    rolldownOptions: {
      input: Object.fromEntries(
        pages.map((page) => [page, join(__dirname, `${page}.html`)]),
      ),
    },
  },
  plugins: [{
    name: 'preserve-static-asset-urls',
    apply: 'build',
    generateBundle() {
      // Keep original URLs available to HTML and scripts that construct paths at runtime.
      for (const name of readdirSync(assets)) {
        this.emitFile({
          type: 'asset',
          fileName: `assets/${name}`,
          source: readFileSync(join(assets, name)),
        });
      }
    },
  }],
};
