document.getElementById('year').textContent = new Date().getFullYear();

const search = document.querySelector('.search input');
const results = document.querySelector('.results');
const conferences = Array.from(document.querySelectorAll('tbody tr'), row => ({
  row,
  text: row.innerText.toLowerCase().replace(/\s+/g, ' ')
}));

function filterConferences() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const { row, text } of conferences) {
    row.hidden = !text.includes(query);
    if (!row.hidden) count++;
  }
  results.textContent = !query ? '' : count
    ? `${count} of ${conferences.length} conferences`
    : 'No conferences found. Try another year, location or organisation.';
}

search.closest('label').hidden = false;
search.addEventListener('input', filterConferences);
window.addEventListener('pageshow', filterConferences);

const navigation = document.querySelectorAll('nav a[href^="#"]');
const header = document.querySelector('.masthead');
const about = document.getElementById('about');
const upcoming = document.getElementById('upcoming');
const historySection = document.getElementById('history');

function highlightSection() {
  const edge = header.offsetHeight + 32;
  const upcomingTop = upcoming.getBoundingClientRect().top;
  const alongside = upcomingTop === about.getBoundingClientRect().top;
  let active = about;
  if (historySection.getBoundingClientRect().top <= edge) {
    active = historySection;
  } else if (alongside ? location.hash === '#upcoming' : upcomingTop <= edge) {
    active = upcoming;
  }
  for (const link of navigation) {
    if (link.hash === '#' + active.id) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
window.addEventListener('hashchange', highlightSection);
highlightSection();
