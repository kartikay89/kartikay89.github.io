const select = selector => document.querySelector(selector);
const now = new Date();
const years = now.getFullYear() - 2021 - Number(now.getMonth() < 2);
if (years > 0) select('#years').textContent = ' · ' + years + '+ years';

const cards = select('.cards');
const controls = select('.controls');
controls.hidden = false;
function advance(forward) {
  if (cards.scrollWidth <= cards.clientWidth + 2) {
    if (forward) cards.append(cards.firstElementChild);
    else cards.prepend(cards.lastElementChild);
    select('#status').textContent = 'First project: ' + cards.querySelector('h3').textContent;
    return;
  }
  const items = Array.from(cards.children);
  const index = items.findIndex(item => item.getBoundingClientRect().right > cards.getBoundingClientRect().left + item.clientWidth / 2);
  const target = items[(index + (forward ? 1 : -1) + items.length) % items.length];
  cards.scrollLeft += target.getBoundingClientRect().left - cards.firstElementChild.getBoundingClientRect().left - cards.scrollLeft;
  select('#status').textContent = target.querySelector('h3').textContent;
}
select('#next').onclick = () => advance(true);
select('#prev').onclick = () => advance(false);

const track = select('.track');
const group = select('.group');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
function sizeStrip() {
  while (track.children.length > 1) track.lastElementChild.remove();
  if (reduce.matches) return;
  const width = group.getBoundingClientRect().width;
  track.style.setProperty('--unit', width + 'px');
  for (let i = 0; i < Math.ceil(track.parentElement.clientWidth / width); i++) {
    const copy = group.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    track.append(copy);
  }
  track.classList.add('moving');
}
new ResizeObserver(sizeStrip).observe(track.parentElement);
reduce.addEventListener('change', sizeStrip);
const motion = select('#motion');
motion.hidden = false;
motion.onclick = () => {
  motion.textContent = track.classList.toggle('paused') ? 'Resume motion' : 'Pause motion';
};
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  }
});
document.querySelectorAll('main section').forEach(section => observer.observe(section));
