/* 把题干/选项/解析里的 \(...\) 与 $...$ 公式用本地 KaTeX 渲染，其余文字做 HTML 转义。 */
(function () {
  'use strict';
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function renderMath(tex, display) {
    if (typeof window.katex === 'undefined' || !window.katex.renderToString) return esc(tex);
    try {
      return window.katex.renderToString(tex, { displayMode: !!display, throwOnError: false, strict: false, trust: false, output: 'html' });
    } catch (e) {
      return esc(tex);
    }
  }
  function rich(text) {
    var s = String(text == null ? '' : text);
    var re = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\$([^$\n]+?)\$|\\\(([\s\S]+?)\\\)/g;
    var out = '', last = 0, m;
    while ((m = re.exec(s))) {
      out += esc(s.slice(last, m.index)).replace(/\n/g, '<br>');
      var tex = m[1] != null ? m[1] : m[2] != null ? m[2] : m[3] != null ? m[3] : m[4];
      out += renderMath(String(tex).trim(), m[1] != null || m[2] != null);
      last = re.lastIndex;
    }
    out += esc(s.slice(last)).replace(/\n/g, '<br>');
    return out;
  }
  window.ZXMath = { rich: rich, esc: esc, hasKatex: typeof window.katex !== 'undefined' };
})();
