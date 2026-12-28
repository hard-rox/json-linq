export const codeThemes = /** @type {const} */ ({ light: 'github-light-default', dark: 'github-dark-default' });

// Names the focusable, scrollable <pre> without adding a landmark per code block.
export const codeGroup = {
  name: 'code-group',
  pre(node) {
    node.properties.role = 'group';
    node.properties.ariaLabel = `${this.options.lang} code`;
  },
};
