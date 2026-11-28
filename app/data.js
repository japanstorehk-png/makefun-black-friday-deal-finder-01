import { moreDeals } from './more-deals.js';

const localDeals = [
  {
    id: 'the-brick',
    title: 'The Brick',
    store: 'Amazon',
    category: 'Home & Garden',
    price: 57.0,
    was: 75.0,
    url: 'https://www.amazon.com/s?k=The+Brick',
    checked: '2026-11-29T00:00:00Z',
    source: 'ZDNet Black Friday live blog 2026',
    signal: 'strong_price: 24% off at Amazon (57 vs 75) for The Brick.'
  },
  {
    id: 'tcl-65-inch',
    title: 'TCL QM8L 65-inch',
    store: 'Best Buy',
    category: 'Electronics',
    price: 999.99,
    was: 2599.99,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+QM8L+65-inch',
    checked: '2026-11-29T00:00:00Z',
    source: 'ZDNet Black Friday live blog 2026',
    signal: 'new_low: The TCL QM8L 65-inch is a new low price for a 65-inch TV, making it a great deal for those looking to upgrade their home entertainment system.'
  },
  {
    id: 'roku-streaming-stick',
    title: 'Roku Streaming Stick',
    store: 'Amazon',
    category: 'Electronics',
    price: 19.0,
    was: 40.0,
    url: 'https://www.amazon.com/s?k=Roku+Streaming+Stick',
    checked: '2026-11-29T00:00:00Z',
    source: 'ZDNet Black Friday live blog 2026',
    signal: 'strong_price: The Roku Streaming Stick is a great deal for those looking to stream content to their TV, with a significant discount on the original price.'
  },
  {
    id: 'dewalt-max-20v',
    title: 'DeWalt Max 20V cordless drill and impact driver',
    store: 'Lowes',
    category: 'Home & Garden',
    price: 149.0,
    was: 239.0,
    url: 'https://www.lowes.com/search?searchTerm=DeWalt+Max+20V+cordless+drill+and+impact+driver',
    checked: '2026-11-29T00:00:00Z',
    source: 'ZDNet Black Friday live blog 2026',
    signal: 'strong_price: The DeWalt Max 20V cordless drill and impact driver is a great deal for those looking to upgrade their power tools, with a significant discount on the original price.'
  },
  {
    id: 'airpods-pro-3',
    title: 'AirPods Pro 3',
    store: 'Amazon',
    category: 'Electronics',
    price: 149.0,
    was: 249.0,
    url: 'https://www.amazon.com/s?k=AirPods+Pro+3',
    checked: '2026-11-29T00:00:00Z',
    source: 'ZDNet Black Friday live blog 2026',
    signal: 'strong_price: The AirPods Pro 3 is a great deal for those looking to upgrade their wireless earbuds, with a significant discount on the original price.'
  }
];
export const deals = [...localDeals, ...moreDeals];