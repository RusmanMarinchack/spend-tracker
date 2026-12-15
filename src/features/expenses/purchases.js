export const months = {
  '2026-12': {
    title: 'Грудень 2026',
    purchases: [
      { id: 'silpo', name: 'Сільпо', date: '2 грудня', method: 'Apple Pay', amount: '−684 ₴', category: 'groceries', icon: 'cart' },
      { id: 'okko', name: 'OKKO', date: '1 грудня', method: 'Картка', amount: '−1 200 ₴', category: 'fuel', icon: 'fuel' },
      { id: 'cafe', name: 'Кав’ярня', date: '1 грудня', method: 'Готівка', amount: '−95 ₴', category: 'cafe', icon: 'coffee' },
    ],
  },
  '2026-11': { title: 'Листопад 2026', purchases: [] },
};

export const decemberDraft = {
  id: 'silpo-draft', name: 'Сільпо', date: '2 грудня', method: 'Apple Pay',
  amount: 'Без суми', category: 'groceries', icon: 'cart', draft: true,
};
