// Fælles nøgle-format: "/mappe/note" og "/mappe/" for index-sider
export const toKey = (u: string) =>
  decodeURI(u).replace(/\.(md|html)$/, '').replace(/\/index$/, '/').toLowerCase()
