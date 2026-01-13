import { MENU_ITEMS, CATEGORIES } from './mockData';

export const fetchMenuData = () => {
  return new Promise((resolve) => {
    // Simulating a 1-second network delay
    setTimeout(() => {
      resolve({
        categories: CATEGORIES,
        items: MENU_ITEMS,
      });
    }, 1000);
  });
};