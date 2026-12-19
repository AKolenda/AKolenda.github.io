// Code block colours (Shiki theme). Soft grey panel, cobalt functions to match the site accent.
export default {
  name: 'andrija-light',
  type: 'light',
  colors: { 'editor.background': '#f3f4f6', 'editor.foreground': '#2a2e35' },
  tokenColors: [
    { settings: { foreground: '#2a2e35' } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#9ca1aa', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control', 'keyword.operator.new', 'keyword.operator.expression', 'variable.language'], settings: { foreground: '#7b4bc9' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call entity.name.function'], settings: { foreground: '#2547d0' } },
    { scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'], settings: { foreground: '#0f7a59' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character', 'support.constant'], settings: { foreground: '#b0580c' } },
    { scope: ['entity.name.type', 'support.type', 'support.class', 'entity.name.class', 'entity.other.inherited-class'], settings: { foreground: '#a3376c' } },
    { scope: ['punctuation', 'meta.brace', 'keyword.operator', 'punctuation.separator', 'punctuation.terminator'], settings: { foreground: '#8a919c' } },
    { scope: ['entity.name.tag'], settings: { foreground: '#2547d0' } },
    { scope: ['entity.other.attribute-name'], settings: { foreground: '#7b4bc9' } },
    { scope: ['support.type.property-name', 'meta.object-literal.key', 'variable.other.property'], settings: { foreground: '#2a2e35' } },
    { scope: ['markup.heading'], settings: { foreground: '#2547d0', fontStyle: 'bold' } },
    { scope: ['markup.inserted'], settings: { foreground: '#0f7a59' } },
    { scope: ['markup.deleted'], settings: { foreground: '#b42318' } },
  ],
};
