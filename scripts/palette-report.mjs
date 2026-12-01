import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const html = value => String(value ?? '—').replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[ch]));
const csv = value => '"' + String(value ?? '').replaceAll('"', '""') + '"';

export function writeReport(output, inventory, captures) {
  const { rows, localColors, commit } = inventory;
  const sample = Object.fromEntries(captures.slice(0, 2).map(capture => [capture.mode, capture.palettes]));
  const columns = ['颜色变量', '原版浅色', '主题浅色', '原版深色', '主题深色', '局部覆盖', '源码引用行数'];
  const data = row => [row.token, row.originalResolved.light, row.theme?.light, row.originalResolved.dark, row.theme?.dark,
    row.scoped.map(({ selector, value }) => selector + ' → ' + value).join('\n'), row.references.length];
  const cell = (value, resolved) => {
    const swatch = resolved ?? value;
    return (swatch && !swatch.includes('var(') ? `<i style="background:${html(swatch)}"></i>` : '') +
      `<code>${html(value)}</code>`;
  };

  writeFileSync(join(output, 'palette.csv'), '\uFEFF' + [columns, ...rows.map(data)].map(row => row.map(csv).join(',')).join('\r\n') + '\r\n');
  writeFileSync(join(output, 'review.json'), JSON.stringify({ ...inventory, captures }, null, 2) + '\n');
  const review = captures.map(({ title, mode, original, theme, palettes }) => {
    const changes = rows.filter(({ token }) => palettes.original.region[token] !== palettes.theme.region[token] && palettes.original.region[token] !== undefined);
    return `<section><h3>${html(title)} · ${mode === 'dark' ? '深色' : '浅色'}</h3>
    <div class="pair">${[[original, '原版'], [theme, '主题配色']].map(([file, label]) =>
      `<figure><figcaption>${label}</figcaption><a href="${html(file)}"><img loading="lazy" src="${html(file)}" alt="${html(title)} ${label}"></a></figure>`).join('')}</div>
    <details><summary>此区域继承的原版变量变化（${changes.length}；按实际控件的 CSS 核对用色）</summary><ul>
    ${changes.map(({ token }) => `<li><code>${html(token)}</code> · ${html(palettes.original.region[token])} → ${html(palettes.theme.region[token])}</li>`).join('')}</ul></details></section>`;
  }).join('');
  const table = rows.map(row => {
    const { token, original, theme, scoped, references } = row;
    const usages = Map.groupBy(references, ({ file }) => file);
    return `<tr><th scope="row"><code>${html(token)}</code></th>
      ${['light', 'dark'].map(mode => `<td title="${html(original[mode])}">${cell(row.originalResolved[mode], sample[mode]?.original.body[token])}</td>
      <td>${cell(theme?.[mode], sample[mode]?.theme.body[token])}</td>`).join('')}
    <td>${scoped.length ? `<details><summary>${scoped.length} 条</summary><ul>${scoped.map(({ selector, value }) =>
      `<li><code>${html(selector)}</code> · ${cell(value)}</li>`).join('')}</ul></details>` : '—'}</td>
    <td>${references.length ? `<details><summary>${references.length} 行 / ${usages.size} 文件</summary><ul>
      ${[...usages].map(([file, refs]) => `<li><a href="https://github.com/deepseek-ai/deepseek-harness/blob/${commit}/${encodeURI(file)}#L${refs[0].line}">${html(file)}</a> · ${refs.map(({ line }) => line).join(', ')}</li>`).join('')}
    </ul></details>` : '—'}</td></tr>`;
  }).join('');
  writeFileSync(join(output, 'index.html'), `<!doctype html><html lang="zh-CN"><meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1"><title>DSH 主题配色审查</title>
  <style>body{font:15px/1.55 system-ui,sans-serif;margin:28px;color:#21212a;background:#faf9fc}
  .pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px} figure{margin:0} img{width:100%;display:block;border:1px solid #ddd;border-radius:8px}
  section{margin:24px 0} table{border-collapse:collapse;width:100%} th,td{border:1px solid #dedbe3;padding:7px;text-align:left;vertical-align:top;overflow-wrap:anywhere}
  i{width:16px;height:16px;display:inline-block;border:1px solid #a39aa9;border-radius:4px;margin-right:5px;vertical-align:middle}
  .table{overflow:auto} code{font-size:12px} @media(max-width:760px){body{margin:12px}.pair{grid-template-columns:1fr}}</style>
  <main><h1>DSH 主题配色审查</h1><p>原版源码 <code>${html(commit)}</code>。每组使用同一 DSH 界面、数据和视口，右图叠加主题变量与设置配色。壁纸、装饰和 Liquid Glass 不参与此次颜色对比。</p>
  <p><a href="#screens">页面截图</a> · <a href="#tokens">颜色对照表</a> · <a href="palette.csv">CSV</a> · <a href="review.json">JSON 和截图清单</a></p>
  <h2 id="screens">代表页面</h2>${review || '<p>本次尚无截图。</p>'}
  <h2 id="tokens">颜色对照表</h2><p>原版列展开纯变量引用，悬停可查看源码表达式。色块优先使用渲染时的值。引用扫描包含经设计 token 间接引用的行，同一界面可能由多个文件组成。链接所指为固定原版提交。</p>
  <div class="table"><table><thead><tr>${columns.map(name => `<th>${name}</th>`).join('')}</tr></thead><tbody>${table}</tbody></table></div>
  <h2>主题自绘颜色字面量</h2><p>包含装饰和粒子中独立写出的颜色；源码定位见 JSON，也可用于人工检查。</p>
  <ul>${localColors.map(({ file, line, colors }) => `<li><code>${html(file)}:${line}</code> · ${colors.map(color => cell(color)).join('、')}</li>`).join('')}</ul></main></html>\n`);
}
