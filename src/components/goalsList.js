import { getGoals, removeGoal } from '../modules/storage.js';
import { formatCoords } from '../utils/format.js';
import { getNote } from '../modules/getNote.js';

export function renderGoalsList(listEl, emptyTextEl) {
  const goals = getGoals();
  listEl.innerHTML = '';

  if (!goals.length) {
    if (emptyTextEl) emptyTextEl.style.display = 'block';
    return;
  }
  if (emptyTextEl) emptyTextEl.style.display = 'none';

  goals.forEach((g, i) => {
    const li = document.createElement('li');
    li.className = 'goal-item';

    const content = document.createElement('div');
    content.className = 'goal-content';
    content.innerHTML = `
      <div class="goal-title">${escapeHtml(g.note || 'Cel podróży')}</div>
      <div class="goal-meta">
        Temp: ${g.temperature} °C,
        Pogoda: ${getNote(g.code) || g.code},
        ${formatCoords(g.lat, g.lng)}
      </div>
    `;

    const delBtn = document.createElement('button');
    delBtn.className = 'goal-delete';
    delBtn.type = 'button';
    delBtn.textContent = 'Usuń';
    delBtn.addEventListener('click', () => {
      removeGoal(i);
      renderGoalsList(listEl, emptyTextEl);
    });

    li.appendChild(content);
    li.appendChild(delBtn);
    listEl.appendChild(li);
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
