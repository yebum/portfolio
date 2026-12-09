// createRecognition owns its markup and DOM interactions.
export function createRecognition({ D, t, $, $$, esc, pad2, externalUrl, TOTAL }) {
  function renderRecognition() {
    let awardYear = '';
    $('#awards').innerHTML = D.awards.map(a => {
      const year = String(a.year).slice(0, 4);
      const divider = year !== awardYear ? `<li class="award-year mono">${esc(year)}</li>` : '';
      awardYear = year;
      return `${divider}<li class="award-row">
        <span class="award-date mono dim">${esc(a.year)}</span>
        <span class="award-main"><strong class="award-project">${esc(a.project)}</strong><span class="award-title">${esc(a.title)}</span></span>
        <span class="award-prize chip chip--award">${esc(a.prize)}</span>
        <span class="award-actions">
          ${a.id ? `<a class="chip chip--light" href="#/work/${esc(a.id)}" aria-label="${esc(a.project)} ${t('프로젝트 보기', 'project')}">${t('프로젝트', 'Project')} ↗</a>` : ''}
          ${externalUrl(a.source) ? `<a class="chip" href="${esc(externalUrl(a.source))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(a.title)} ${t('관련 자료', 'Related materials')}: ${esc(a.sourceLabel)}">${t('관련 자료', 'Related materials')} ↗</a>` : a.sourceKind === 'none' ? '' : `<span class="award-unverified">${t('관련 공개 자료 확인 중', 'Public source being verified')}</span>`}
        </span>
      </li>`;
    }).join('');

    const SHOW = 12, exp = $('#experience'), more = $('#exp-more');
    let experienceYear = '';
    exp.innerHTML = D.experience.map(([y, name, sub], i) => {
      const year = String(y).slice(0, 4);
      const divider = year !== experienceYear ? `<span class="cv-year mono">${esc(year)}</span>` : '';
      experienceYear = year;
      return `<li${i >= SHOW ? ' hidden' : ''}>${divider}<span class="mono dim">${esc(y)}</span><span class="cv-name">${esc(name)}</span>${sub ? `<span class="cv-sub">${esc(sub)}</span>` : ''}</li>`;
    }).join('');
    $('#exp-count').textContent = pad2(D.experience.length);
    more.textContent = `${t('전체 보기', 'Show all')} ${D.experience.length}`;
    more.addEventListener('click', () => {
      const open = more.getAttribute('aria-expanded') !== 'true';
      $$('li', exp).forEach((li, i) => { if (i >= SHOW) li.hidden = !open; });
      more.setAttribute('aria-expanded', open);
      more.textContent = open ? t('접기', 'Show less') : `${t('전체 보기', 'Show all')} ${D.experience.length}`;
    });

    $('#stat-projects').textContent = TOTAL;
    $('#stat-awards').textContent = D.awards.length;
  }

  return renderRecognition;
}
