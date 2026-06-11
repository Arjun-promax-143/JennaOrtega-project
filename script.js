const episodes = [
  {
    title: 'Sunrise City Cruise',
    date: 'June 2026',
    duration: '12:34',
    summary: 'Explore the city at dawn with smooth streets, hidden cafes, and real talk on commuter gear.',
    thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Forest Trail Vlog',
    date: 'May 2026',
    duration: '18:20',
    summary: 'Hit the woods, follow trail footage, and learn how to film mountain singletrack safely.',
    thumbnail: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Weekend Bikepacking Setup',
    date: 'April 2026',
    duration: '14:05',
    summary: 'Pack light, choose the right gear, and discover a favorite overnight ride route.',
    thumbnail: 'https://images.unsplash.com/photo-1533699896169-3f2758d1d7e6?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Night Ride Story',
    date: 'March 2026',
    duration: '11:50',
    summary: 'Capture glowing lights, city reflections, and the best safety gear for after-dark adventures.',
    thumbnail: 'https://images.unsplash.com/photo-1472653431158-6364773b2a56?auto=format&fit=crop&w=900&q=80'
  }
];

const routeGrid = document.getElementById('routeGrid');

episodes.forEach(episode => {
  const card = document.createElement('article');
  card.className = 'episode-card';

  card.innerHTML = `
    <img src="${episode.thumbnail}" alt="${episode.title} thumbnail" />
    <div class="episode-card-content">
      <h3>${episode.title}</h3>
      <p>${episode.summary}</p>
      <div class="meta">
        <span>${episode.date}</span>
        <span>${episode.duration}</span>
      </div>
    </div>
  `;

  routeGrid.appendChild(card);
});
