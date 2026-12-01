// Retire les @import vers Google Fonts : Inter est auto-hébergée (@fontsource/inter).
const plugin = () => ({
  postcssPlugin: 'strip-google-fonts',
  OnceExit(root) {
    root.walkAtRules('import', (rule) => {
      if (rule.params.includes('fonts.googleapis.com')) {
        rule.remove();
      }
    });
  },
});
plugin.postcss = true;

module.exports = plugin;
