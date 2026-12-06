const select = selector => document.querySelector(selector);
const now = new Date();
const years = now.getFullYear() - 2021 - Number(now.getMonth() < 2);
if (years > 0) select('#years').textContent = ' · ' + years + '+ years';

const cards = select('.cards');
const controls = select('.controls');
controls.hidden = false;
const projects = Array.from(cards.children);
let current = 1;
const dots = projects.map((project, index) => {
  const dot = document.createElement('button');
  const titleLink = project.querySelector('h3 a');
  const link = titleLink.cloneNode(false);
  link.textContent = 'View project →';
  link.className = 'project-link';
  link.setAttribute('aria-label', 'View ' + titleLink.textContent);
  project.querySelector('.body').append(link);
  dot.setAttribute('aria-label', 'Feature ' + titleLink.textContent);
  dot.onclick = () => show(index);
  select('.indicators').append(dot);
  return dot;
});
function show(index, announce = true) {
  current = (index + projects.length) % projects.length;
  for (const offset of [-1, 0, 1]) {
    const i = (current + offset + projects.length) % projects.length;
    cards.append(projects[i]);
    projects[i].classList.toggle('featured', offset === 0);
    dots[i].setAttribute('aria-pressed', String(offset === 0));
  }
  if (announce) select('#status').textContent = projects[current].querySelector('h3').textContent;
}
show(current, false);
select('#next').onclick = () => show(current + 1);
select('#prev').onclick = () => show(current - 1);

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
