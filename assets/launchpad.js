
async function loadCatalog(){
  const res = await fetch('./tools.json');
  if(!res.ok) throw new Error('Could not load tools.json');
  return await res.json();
}
function badgeClass(platform){ return platform === 'claude' ? 'claude' : platform === 'glean' ? 'glean' : 'custom'; }
function sectionOrder(section){ return ['Claude Projects','Glean','Custom'].indexOf(section); }
function bySection(tools){
  const map = {};
  tools.forEach(t => { (map[t.section] ||= []).push(t); });
  return Object.keys(map).sort((a,b) => {
    const ai = sectionOrder(a), bi = sectionOrder(b);
    if(ai === -1 && bi === -1) return a.localeCompare(b);
    if(ai === -1) return 1; if(bi === -1) return -1; return ai - bi;
  }).map(section => ({ section, tools: map[section] }));
}
function renderSidebar(groups){
  const nav = document.getElementById('sidebar-nav');
  nav.innerHTML = groups.map(group => `
    <div class="nav-section">${group.section}</div>
    <div class="nav-list">${group.tools.map(t => `
      <a class="nav-item" href="${t.path}"><i class="ti ${t.tagIcon || 'ti-tool'}"></i><span>${t.name}</span><span class="badge ${badgeClass(t.platform)}">${t.platform === 'custom' ? 'Custom' : t.platform[0].toUpperCase()+t.platform.slice(1)}</span></a>
    `).join('')}</div>
  `).join('');
}
function renderCards(groups){
  const mount = document.getElementById('tool-groups');
  mount.innerHTML = groups.map(group => `
    <section>
      <div class="section-head"><div><h2>${group.section}</h2><p>${group.tools.length} tool${group.tools.length===1?'':'s'} in this workspace.</p></div></div>
      <div class="cards">${group.tools.map(t => `
        <article class="card">
          <div class="card-top">
            <div>
              <div class="card-tag"><i class="ti ${t.tagIcon || 'ti-tool'}"></i>${t.tag || t.section}</div>
              <h3>${t.name}</h3>
            </div>
            <span class="status ${t.status}">${t.status.replace('-', ' ')}</span>
          </div>
          <p>${t.desc}</p>
          <div class="meta">${(t.files || []).slice(0,2).map(f => `<span><i class="ti ti-file-spreadsheet"></i>${f}</span>`).join('')}${(t.outputs || []).slice(0,2).map(o => `<span><i class="ti ti-code"></i>${o}</span>`).join('')}</div>
          <div class="actions">
            <a class="btn btn-primary" href="${t.path}"><i class="ti ti-arrow-right"></i>Open workspace</a>
            ${t.legacyToolId ? `<a class="btn btn-secondary" href="./legacy/index.html?tool=${t.legacyToolId}"><i class="ti ti-history"></i>Legacy mode</a>` : ''}
          </div>
        </article>
      `).join('')}</div>
    </section>
  `).join('');
}
(async function init(){
  const tools = await loadCatalog();
  const groups = bySection(tools);
  renderSidebar(groups);
  renderCards(groups);
  document.getElementById('tool-count').textContent = tools.length;
  document.getElementById('folder-count').textContent = tools.length + 2;
  document.getElementById('state-count').textContent = tools.filter(t => t.status !== 'standalone').length;
})();
