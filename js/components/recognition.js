// createRecognition owns its markup and DOM interactions.
export function createRecognition({ D, t, $, $$, esc, pad2, externalUrl, TOTAL }) {
  function renderRecognition() {
    let awardYear = '';
    $('#awards').innerHTML = D.awards.map(a => {
      const year = String(a.year).slice(0, 4);
      const divider = year !== awardYear ? `<li class="award-year mono">${esc(year)}</li>` : '';
      awardYear = year;
      const source = externalUrl(a.source);
      return `${divider}<li class="award-row">
        <span class="award-date mono dim">${esc(a.year)}</span>
        <span class="award-main">
          <span class="award-line"><strong class="award-title">${esc(a.title)}</strong><span class="award-prize">${esc(a.prize)}</span></span>
          ${a.id ? `<a class="award-project" href="#/work/${esc(a.id)}" aria-label="${esc(a.project)} ${t('프로젝트 보기', 'project')}">${esc(a.project)} ↗</a>` : `<span class="award-project">${esc(a.project)}</span>`}
        </span>
        ${source ? `<a class="award-source" href="${esc(source)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(a.title)} ${t('관련 자료', 'Related materials')}: ${esc(a.sourceLabel)}">${t('자료', 'Source')} ↗</a>` : '<span class="award-source" aria-hidden="true"></span>'}
      </li>`;
    }).join('');
    $('#award-count').textContent = pad2(D.awards.length);

    const exp = $('#experience');
    let experienceYear = '';
    exp.innerHTML = D.experience.map(([y, name, sub]) => {
      const year = String(y).slice(0, 4);
      const divider = year !== experienceYear ? `<li class="cv-year mono">${esc(year)}</li>` : '';
      experienceYear = year;
      return `${divider}<li class="cv-row"><span class="mono dim">${esc(y)}</span><span class="cv-main"><span class="cv-name">${esc(name)}</span>${sub ? `<span class="cv-sub">${esc(sub)}</span>` : ''}</span></li>`;
    }).join('');
    $('#exp-count').textContent = pad2(D.experience.length);

    $('#stat-projects').textContent = TOTAL;
    $('#stat-awards').textContent = D.awards.length;
  }

  return renderRecognition;
}
