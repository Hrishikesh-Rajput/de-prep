export const dkey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const addDays = (key, n) => {
  const [y, m, d] = key.split('-').map(Number);
  return dkey(new Date(y, m - 1, d + n));
};

export const isDue = (card, today = dkey()) => !card || !card.due || card.due <= today;

// rating: 'again' | 'good' | 'easy'
export function schedule(card, rating, today = dkey()) {
  const c = { ease: 2.5, interval: 0, reps: 0, due: null, ...(card || {}) };
  let { ease, interval, reps } = c;

  if (rating === 'again') {
    reps = 0;
    interval = 0;
    ease = Math.max(1.3, ease - 0.2);
  } else if (rating === 'good') {
    reps += 1;
    interval = reps === 1 ? 1 : reps === 2 ? 3 : Math.max(1, Math.round(interval * ease));
  } else {
    reps += 1;
    interval = reps === 1 ? 3 : reps === 2 ? 7 : Math.max(1, Math.round(interval * ease * 1.3));
    ease += 0.15;
  }
  return { ease, interval, reps, due: addDays(today, interval) };
}

export const label = (card, rating) => {
  const { interval } = schedule(card, rating);
  return interval === 0 ? '<1d' : `${interval}d`;
};