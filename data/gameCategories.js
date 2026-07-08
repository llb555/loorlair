/**
 * Canonical GAME_CATEGORIES (imported by src/utils/games.js and build scripts).
 * @typedef {Object} GameCategoryDef
 * @property {string} id
 * @property {string} label
 * @property {string} [icon]
 * @property {boolean} [inNav]
 * @property {number} [navOrder]
 * @property {boolean} [inMenu]
 * @property {number} menuOrder
 * @property {boolean} [onHome]
 * @property {number} homeOrder
 */

/** @type {GameCategoryDef[]} */
export const GAME_CATEGORIES = [
  {
    id: 'eliminate',
    label: 'Eliminate',
    icon: 'Eliminate.svg',
    inNav: true,
    navOrder: 1,
    menuOrder: 70,
    homeOrder: 70,
  },
  {
    id: 'puzzle',
    label: 'Puzzle',
    icon: 'Puzzle.svg',
    inNav: true,
    navOrder: 2,
    menuOrder: 50,
    homeOrder: 50,
  },
  {
    id: 'action',
    label: 'Action',
    icon: 'Action.svg',
    inNav: true,
    navOrder: 3,
    menuOrder: 10,
    homeOrder: 10,
  },
  {
    id: 'agile',
    label: 'Agile',
    icon: 'Agile.svg',
    inNav: true,
    navOrder: 4,
    menuOrder: 80,
    homeOrder: 80,
  },
  {
    id: 'adventure',
    label: 'Adventure',
    icon: 'Adventure.svg',
    menuOrder: 20,
    homeOrder: 20,
  },
  {
    id: 'casual',
    label: 'Casual',
    icon: 'Casual.svg',
    menuOrder: 30,
    homeOrder: 30,
  },
  {
    id: 'clicker',
    label: 'Clicker',
    icon: 'Clicker.svg',
    menuOrder: 40,
    homeOrder: 40,
  },
  {
    id: 'driving',
    label: 'Driving',
    icon: 'Driving.svg',
    menuOrder: 45,
    homeOrder: 45,
  },
  {
    id: 'shooting',
    label: 'Shooting',
    icon: 'Shooting.svg',
    menuOrder: 55,
    homeOrder: 55,
  },
  {
    id: 'leisure',
    label: 'Leisure',
    icon: 'Leisure.svg',
    menuOrder: 90,
    homeOrder: 90,
  },
  {
    id: 'card',
    label: 'Card',
    icon: 'Card.svg',
    menuOrder: 100,
    homeOrder: 100,
  },
  {
    id: 'sports',
    label: 'Sports',
    icon: 'Sports.svg',
    menuOrder: 110,
    homeOrder: 110,
  },
]

export function categoryPath(id) {
  return `/games/category/${id}`
}

export function categoryById(id) {
  if (!id) return undefined
  return GAME_CATEGORIES.find((c) => c.id === String(id).toLowerCase())
}

export function categoryLabel(id) {
  const cat = categoryById(id)
  if (cat) return cat.label
  const s = String(id || '')
  if (!s) return ''
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()
}

function sortedNavGameCategories() {
  return GAME_CATEGORIES.filter((c) => c.inNav).sort(
    (a, b) => (a.navOrder ?? 0) - (b.navOrder ?? 0),
  )
}

function sortedMenuGameCategories() {
  return GAME_CATEGORIES.filter((c) => c.inMenu !== false).sort(
    (a, b) => a.menuOrder - b.menuOrder,
  )
}

export const HOME_CATEGORY_ORDER = GAME_CATEGORIES.filter((c) => c.onHome !== false)
  .sort((a, b) => a.homeOrder - b.homeOrder)
  .map((c) => c.label)

export const NAV_CATEGORIES = [
  { id: 'home', label: 'Home', to: '/games' },
  { id: 'articles', label: 'Articles', to: '/articles' },
  ...sortedNavGameCategories().map((c) => ({
    id: c.id,
    label: c.label,
    to: categoryPath(c.id),
  })),
  { id: 'all', label: 'All', to: '/games#all-categories' },
]

export const MENU_CATEGORIES = [
  { id: 'home', label: 'Home', to: '/games', icon: 'Home.svg' },
  ...sortedMenuGameCategories().map((c) => ({
    id: c.id,
    label: c.label,
    to: categoryPath(c.id),
    icon: c.icon,
  })),
]

export function sideMenuCategories() {
  return MENU_CATEGORIES.map((cat) => ({
    id: cat.id,
    label: cat.label,
    to: cat.to,
    iconSrc: cat.icon ? `/images/icon/${cat.icon}` : undefined,
  }))
}
