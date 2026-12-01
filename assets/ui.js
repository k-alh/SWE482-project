// Shared page chrome: top bar, step tracker and submission status.
window.UI = {
  STEPS: ['Who are you', 'Choose prototype', 'Read scenario', 'Evaluate', 'Done'],
  topbar(expertId, label) {
    const E = window.EVAL, ex = E.experts[expertId];
    const who = ex ? `<div class="who"><span class="av">${E.esc(ex.name[0])}</span><span>${E.esc(ex.name)} · <a href="/experts.html">switch</a></span></div>` : (label ? `<div class="who">${E.esc(label)}</div>` : '');
    const el = document.createElement('header');
    el.className = 'topbar';
    el.innerHTML = `<div class="wrap"><a class="brand" href="/"><span class="mark">FF</span><span><b>Usability evaluation</b><span>SWE482 · Flawed Flows, Better Fixes</span></span></a>${who}</div>`;
    document.body.prepend(el);
  },
  stepper(now, steps) {
    return `<ol class="steps" aria-label="Progress">${(steps || this.STEPS).map((s, i) =>
      `<li class="${i < now ? 'done' : i === now ? 'now' : ''}"${i === now ? ' aria-current="step"' : ''}><span>${s}</span></li>`).join('')}</ol>`;
  },
  // Which (expert, flow) pairs are submitted: server records plus this browser's record.
  async status() {
    const E = window.EVAL, done = new Set();
    Object.keys(E.experts).forEach(x => Object.keys(E.flows).forEach(f => { if (E.isDone(x, f)) done.add(x + '|' + f); }));
    let online = false;
    try {
      const r = await fetch('/api/responses', { cache: 'no-store' });
      if (r.ok) { online = true; (await r.json()).forEach(rec => done.add(rec.expert + '|' + rec.flow)); }
    } catch (e) {}
    return { done, online };
  },
  ring(n, total, size = 56) {
    const r = size / 2 - 5, c = 2 * Math.PI * r, p = total ? n / total : 0;
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#e1e4ea" stroke-width="6"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${p >= 1 ? '#15803d' : '#2563eb'}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${c * p} ${c}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`;
  }
};
