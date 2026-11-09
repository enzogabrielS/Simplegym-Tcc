let evolutionData = null;
let evolutionRequest = 0;

function newHistoryId() {
  const bytes = new Uint32Array(3);
  window.crypto.getRandomValues(bytes);
  return `sessao-${Date.now()}-${[...bytes].map(value => value.toString(16)).join('')}`;
}

function evolutionDate(date, long = false) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('pt-BR', long ? {day:'numeric', month:'long'} : {day:'2-digit',month:'2-digit'});
}

async function loadEvolution(exercise = evolutionData?.selected || '') {
  const requestId = ++evolutionRequest;
  const root = document.getElementById('evolution-content');
  if (!evolutionData) root.innerHTML = '<p class="evolution-status" role="status">Carregando sua evolução…</p>';
  const select = document.getElementById('evolution-exercise');
  const restoreFocus = document.activeElement?.id === 'evolution-exercise';
  const previousScroll = document.getElementById('evolucao').scrollTop;
  if (select) select.disabled = true;
  root.setAttribute('aria-busy', 'true');
  try {
    const query = new URLSearchParams({date:todayDateKey(), exercise});
    const data = await SimpleGymAPI.request(`evolucao.php?${query}`);
    if (requestId !== evolutionRequest) return;
    evolutionData = data;
    renderEvolution();
    if (restoreFocus) {
      document.getElementById('evolution-exercise')?.focus({preventScroll:true});
      document.getElementById('evolucao').scrollTop = previousScroll;
    }
  } catch (error) {
    if (requestId !== evolutionRequest) return;
    root.innerHTML = `<div class="evolution-empty"><i data-lucide="cloud-off"></i><h2>Não foi possível carregar</h2><p>${escapeHTML(error.message || 'Confira a conexão e tente novamente.')}</p><button type="button" data-evolution-retry>Tentar novamente</button></div>`;
    refreshIcons();
  } finally {
    if (requestId === evolutionRequest) root.removeAttribute('aria-busy');
  }
}

function evolutionMetric(records) {
  const unit = records.at(-1)?.unit;
  if (unit === 'min' || unit === 'seg') return {label:'Duração por série', unit, value:item => item.reps};
  if (records.some(item => item.weight > 0)) return {label:'Carga registrada', unit:state.weightUnit, value:item => displayedWeight(item.weight)};
  return {label:'Repetições por série', unit:'rep.', value:item => item.reps};
}

function evolutionSummary(record) {
  const repetition = record.unit === 'rep' ? 'rep.' : record.unit;
  return `${record.sets} × ${record.reps} ${repetition}${record.unit === 'rep' ? ` · ${record.weight > 0 ? `${displayedWeight(record.weight)} ${state.weightUnit}` : 'peso corporal'}` : ''}`;
}

const EVOLUTION_MILESTONES = [1, 5, 10, 25, 50, 100, 150, 200, 250, 365, 500, 750, 1000];
let evolutionRewardStamp = null;

function evolutionRewards() {
  const total = Math.max(0, Math.floor(Number(state.totalWorkouts) || 0));
  const milestones = [...EVOLUTION_MILESTONES];
  if (milestones.at(-1) <= total) {
    const reached = Math.floor(total / 250) * 250;
    if (reached > milestones.at(-1)) milestones.push(reached);
    milestones.push(reached + 250);
  }
  const nextIndex = milestones.findIndex(value => value > total);
  const next = milestones[nextIndex];
  const previous = milestones[nextIndex - 1] || 0;
  const progress = Math.max(0, Math.min(1, (total - previous) / (next - previous)));
  const start = Math.max(0, nextIndex - 2);
  const visible = milestones.slice(start, start + 3);
  const animate = evolutionRewardStamp !== total;
  evolutionRewardStamp = total;
  const remaining = next - total;
  const headline = total === 0 ? 'Todo começo merece um marco.' : total < 10 ? 'Você já deu o primeiro passo.' : total < 50 ? 'Seu ritmo está crescendo.' : 'Você construiu constância.';
  const medal = value => value >= 200 ? 'crown' : value >= 50 ? 'award' : 'medal';
  return `<section class="evolution-reward-hero ${animate ? 'reward-enter' : ''}" aria-label="Suas conquistas"><div class="reward-hero-top"><span><i data-lucide="sparkles"></i> SEU ESFORÇO, VISÍVEL</span><i data-lucide="star" class="reward-corner-star" aria-hidden="true"></i></div><div class="reward-hero-body"><div class="reward-ring" role="progressbar" aria-label="Progresso para o próximo marco" aria-valuemin="${previous}" aria-valuemax="${next}" aria-valuenow="${total}" aria-valuetext="${total} treinos registrados. Próximo marco: ${next}."><svg viewBox="0 0 140 140" aria-hidden="true"><circle class="reward-ring-track" cx="70" cy="70" r="61"/><circle class="reward-ring-fill" cx="70" cy="70" r="61" pathLength="100" stroke-dasharray="${progress*100} 100"/></svg><span class="reward-ring-center"><i data-lucide="${previous ? medal(previous) : 'flag'}"></i><strong>${total.toLocaleString('pt-BR')}</strong><small>${total===1?'treino':'treinos'}</small></span></div><div class="reward-hero-copy"><h2>${headline}</h2><p>${total ? 'Cada vez que você volta, sua história cresce.' : 'Seu primeiro treino já vale uma conquista.'}</p>${previous ? `<span class="reward-earned"><i data-lucide="badge-check"></i> Marco de ${previous} conquistado</span>` : ''}</div></div><div class="reward-next"><span>Próximo marco <strong>${next.toLocaleString('pt-BR')} treinos</strong></span><span>${remaining===1?'Falta 1 treino':`Faltam ${remaining.toLocaleString('pt-BR')}`}</span></div><div class="reward-progress-track" aria-hidden="true"><i style="--reward-progress:${progress*100}%"></i></div></section><section class="evolution-badges" aria-label="Marcos de treinos"><div class="reward-section-heading"><h2>${previous?'Conquistas no caminho':'Seu caminho começa aqui'}</h2><span>${previous?'Um passo por vez':'Seu primeiro objetivo'}</span></div><div class="reward-badge-grid">${visible.map(value=>{const earned=total>=value;return `<article class="reward-badge ${earned?'earned':value===next?'next':'locked'}"><span class="reward-medal" aria-hidden="true"><i data-lucide="${earned?medal(value):'lock-keyhole'}"></i></span><strong>${value.toLocaleString('pt-BR')} ${value===1?'treino':'treinos'}</strong><small>${earned?'<i data-lucide="check"></i> Conquistado':value===next?'Próxima conquista':'Mais adiante'}</small></article>`;}).join('')}</div></section>`;
}

function evolutionChart(records, metric) {
  if (!records.length) return '';
  const values = records.map(metric.value);
  const max = Math.max(...values, 1);
  const min = Math.max(0, Math.min(...values) - max * .15);
  const span = Math.max(max-min, 1);
  const plot = values.map((value,index) => [records.length === 1 ? 170 : 24 + index * 292 / (records.length-1), 147 - (value-min) / span * 105]);
  const points = plot.map(point => point.join(',')).join(' ');
  const description = records.map((item,index) => `${evolutionDate(item.date)}: ${values[index]} ${metric.unit}`).join('; ');
  const last = plot.at(-1);
  return `<div class="evolution-chart" role="img" aria-label="${escapeHTML(`${metric.label}. ${description}`)}"><svg viewBox="0 0 340 182" aria-hidden="true" focusable="false"><defs><linearGradient id="evolution-chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="currentColor" stop-opacity=".26"/><stop offset="100%" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><line class="evolution-gridline" x1="24" y1="42" x2="316" y2="42"/><line class="evolution-gridline" x1="24" y1="95" x2="316" y2="95"/><line class="evolution-gridline" x1="24" y1="147" x2="316" y2="147"/>${records.length>1 ? `<polygon class="evolution-area" points="${plot[0][0]},147 ${points} ${last[0]},147"/><polyline class="evolution-line" points="${points}"/>` : ''}<circle class="evolution-dot-halo" cx="${last[0]}" cy="${last[1]}" r="11"/>${plot.map(([x,y],index) => `<circle class="evolution-dot" cx="${x}" cy="${y}" r="${index===plot.length-1?5:3}"><title>${escapeHTML(evolutionDate(records[index].date))}: ${values[index]} ${escapeHTML(metric.unit)}</title></circle>`).join('')}<text x="24" y="173">${escapeHTML(evolutionDate(records[0].date))}</text>${records.length>1?`<text x="316" y="173" text-anchor="end">${escapeHTML(evolutionDate(records.at(-1).date))}</text>`:''}</svg></div>`;
}

function renderEvolution() {
  if (!evolutionData) return;
  const {activityDates, exercises, selected, records} = evolutionData;
  const dates = new Set(activityDates);
  const calendar = Array.from({length:30},(_,index) => {
    const date = dateKeyOffset(index-29);
    const active = dates.has(date);
    return `<span class="evolution-day ${active?'trained':''} ${date===todayDateKey()?'today':''}" role="img" aria-label="${escapeHTML(`${evolutionDate(date,true)}: ${active?'treino registrado':'sem treino registrado'}`)}" title="${escapeHTML(`${evolutionDate(date)} · ${active?'Treino':'Sem treino'}`)}"></span>`;
  }).join('');
  let detail = '';
  if (!exercises.length) {
    detail = `<section class="evolution-empty"><span class="evolution-empty-icon"><i data-lucide="chart-no-axes-combined"></i></span><h2>O próximo avanço é seu</h2><p>Conclua um treino para ver suas cargas, repetições e duração ganharem uma história.</p><small>Os treinos anteriores continuam no resumo. O histórico detalhado começa agora.</small><button type="button" data-nav="home">Ver treino de hoje <i data-lucide="arrow-right"></i></button></section>`;
  } else {
    const latest = records.at(-1);
    const comparable = records.filter(item => item.unit === latest?.unit);
    const metric = evolutionMetric(comparable);
    const values = comparable.map(metric.value);
    const difference = values.length>1 ? Math.round((values.at(-1)-values[0])*100)/100 : 0;
    const formatted = number => new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2}).format(number);
    const best = Math.max(...values,0);
    const newBest = values.length>1 && values.at(-1)>Math.max(...values.slice(0,-1));
    const comparison = values.length<2 ? 'Seu primeiro registro' : difference>0 ? `+${formatted(difference)} ${metric.unit} nos registros recentes` : difference===0 ? 'Último resultado igual ao primeiro' : 'Cada treino tem seu ritmo';
    detail = `<section class="evolution-exercise-card"><header class="evolution-card-heading"><div><p class="micro-title">SEU PROGRESSO</p><h2>Pequenos avanços, grandes passos.</h2></div><i data-lucide="trending-up"></i></header><label class="evolution-select-label" for="evolution-exercise">Escolha um exercício</label><select id="evolution-exercise">${exercises.map(item => `<option value="${escapeHTML(item.id)}" ${item.id===selected?'selected':''}>${escapeHTML(item.name)}</option>`).join('')}</select>${latest ? `<div class="evolution-value"><div><span>${metric.label}</span><strong>${formatted(values.at(-1))}<small>${escapeHTML(metric.unit)}</small></strong></div><span class="evolution-best"><i data-lucide="trophy"></i><strong>${formatted(best)} ${escapeHTML(metric.unit)}</strong><small>melhor dos últimos ${comparable.length} registros</small></span></div><div class="evolution-insight ${difference>0?'positive':''}"><i data-lucide="${newBest?'sparkles':difference>0?'trending-up':'activity'}"></i><span>${escapeHTML(newBest?'Sua melhor marca nestes registros!':comparison)}</span></div>${evolutionChart(comparable,metric)}<p class="evolution-chart-note">${comparable.length===1?'Primeiro registro salvo. Sua linha do tempo começa aqui.':`${comparable.length} registros recentes · compare também séries e repetições.`}</p><div class="evolution-latest"><span><i data-lucide="check-circle-2"></i> Último resultado</span><strong>${escapeHTML(evolutionSummary(latest))}</strong></div><details class="evolution-records"><summary>Ver últimos registros <i data-lucide="chevron-down"></i></summary>${[...records].reverse().slice(0,4).map(item=>`<article><div><strong>${escapeHTML(evolutionDate(item.date,true))}</strong><small>${escapeHTML(item.planName)}${item.repeat?' · Repetição sem XP':''}</small></div><span>${escapeHTML(evolutionSummary(item))}</span></article>`).join('')}</details>`:'<p class="evolution-status">Nenhum registro encontrado para este exercício.</p>'}</section>`;
  }
  document.getElementById('evolution-content').innerHTML = `${evolutionRewards()}<section class="evolution-consistency"><div class="evolution-card-heading"><div><p class="micro-title">ÚLTIMOS 30 DIAS</p><h2>Você fez acontecer.</h2></div><span class="evolution-count"><strong>${dates.size}</strong> ${dates.size===1?'dia de treino':'dias de treino'}</span></div><div class="evolution-calendar">${calendar}</div><div class="evolution-calendar-caption"><span>${evolutionDate(dateKeyOffset(-29))}</span><span><i></i> Sua presença conta</span><span>Hoje</span></div></section>${detail}`;
  refreshIcons();
}


document.addEventListener('change', event => {
  if (event.target.id === 'evolution-exercise') loadEvolution(event.target.value);
});
document.addEventListener('click', event => {
  if (event.target.closest('[data-evolution-retry]')) loadEvolution();
});
