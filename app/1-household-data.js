// 1-household-data.js — the Rivera family's seed budget data.
//
// Every figure on the site comes from this file (or from what the household
// adds in the browser). Nothing is fetched from the network. Amounts are in
// US dollars; a transaction is { id, date, label, category, amount } where a
// positive amount is money in and a negative amount is money out.

export const HOUSEHOLD = {
  name: 'The Rivera Family',
  members: 'Maya & Daniel Rivera, Sofia (9) and Leo (6)',
  home: 'A three-bedroom house, two salaries, one shared budget',
  currency: 'USD',
};

export const CATEGORIES = [
  { key: 'housing', label: 'Housing', color: '#1e7a4c' },
  { key: 'groceries', label: 'Groceries', color: '#2f9e6e' },
  { key: 'utilities', label: 'Utilities', color: '#b7791f' },
  { key: 'transport', label: 'Transport', color: '#2b6cb0' },
  { key: 'dining', label: 'Dining out', color: '#c05621' },
  { key: 'kids', label: 'Kids & school', color: '#805ad5' },
  { key: 'health', label: 'Health', color: '#c53030' },
  { key: 'fun', label: 'Fun & treats', color: '#d69e2e' },
  { key: 'clothing', label: 'Clothing', color: '#4a5568' },
  { key: 'savings', label: 'Savings', color: '#276749' },
  { key: 'income', label: 'Income', color: '#1e7a4c' },
];

// Monthly spending limits the family set for November 2026.
export const BUDGET_LIMITS = {
  housing: 1850,
  groceries: 720,
  utilities: 310,
  transport: 420,
  dining: 260,
  kids: 480,
  health: 190,
  fun: 150,
  clothing: 150,
  savings: 800,
};

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', note: 'Six months of rent, for the month nobody plans for.', target: 10000, saved: 6800 },
  { id: 'vacation', name: 'Family vacation', note: 'A week by the sea next summer — Sofia picked the beach.', target: 2400, saved: 1075 },
  { id: 'car', name: 'New car down payment', note: 'Replacing the 2012 hatchback before it gives up.', target: 5000, saved: 1900 },
];

// Transactions, August–November 2026. November is the full month the family
// lives in; earlier months are shorter so the Reports trend stays honest.
export const SEED_TRANSACTIONS = [
  // ---- November 2026 ----
  { id: 'n01', date: '2026-11-01', label: 'Maya — salary, Northside Clinic', category: 'income', amount: 4200 },
  { id: 'n02', date: '2026-11-01', label: 'Rent — Maple Street house', category: 'housing', amount: -1850 },
  { id: 'n03', date: '2026-11-02', label: 'To emergency fund', category: 'savings', amount: -500 },
  { id: 'n04', date: '2026-11-03', label: 'GreenMart — weekly shop', category: 'groceries', amount: -186.40 },
  { id: 'n05', date: '2026-11-04', label: 'City Power — electricity', category: 'utilities', amount: -96.30 },
  { id: 'n06', date: '2026-11-05', label: 'Dentist — Leo check-up', category: 'health', amount: -150 },
  { id: 'n07', date: '2026-11-06', label: 'Gas — Route 9 station', category: 'transport', amount: -52 },
  { id: 'n08', date: '2026-11-07', label: 'Pizza night — Tony’s', category: 'dining', amount: -38.50 },
  { id: 'n09', date: '2026-11-08', label: 'School lunches — November', category: 'kids', amount: -120 },
  { id: 'n10', date: '2026-11-10', label: 'GreenMart — weekly shop', category: 'groceries', amount: -142.75 },
  { id: 'n11', date: '2026-11-11', label: 'Internet — HomeNet', category: 'utilities', amount: -65 },
  { id: 'n12', date: '2026-11-12', label: 'Bus passes — Maya & Daniel', category: 'transport', amount: -96 },
  { id: 'n13', date: '2026-11-13', label: 'Movie night — cinema', category: 'fun', amount: -46 },
  { id: 'n14', date: '2026-11-14', label: 'Pharmacy — winter vitamins', category: 'health', amount: -32.40 },
  { id: 'n15', date: '2026-11-15', label: 'Daniel — salary, Port Logistics', category: 'income', amount: 2650 },
  { id: 'n16', date: '2026-11-15', label: 'To vacation fund', category: 'savings', amount: -200 },
  { id: 'n17', date: '2026-11-17', label: 'GreenMart — weekly shop', category: 'groceries', amount: -168.20 },
  { id: 'n18', date: '2026-11-17', label: 'Soccer fees — Sofia', category: 'kids', amount: -85 },
  { id: 'n19', date: '2026-11-18', label: 'Water bill', category: 'utilities', amount: -48.10 },
  { id: 'n20', date: '2026-11-19', label: 'Lunch out — work friends', category: 'dining', amount: -42.75 },
  { id: 'n21', date: '2026-11-20', label: 'Winter jackets — Sofia & Leo', category: 'clothing', amount: -112.01 },
  { id: 'n22', date: '2026-11-21', label: 'Gas — Route 9 station', category: 'transport', amount: -48.50 },
  { id: 'n23', date: '2026-11-22', label: 'Streaming — November', category: 'fun', amount: -15.99 },
  { id: 'n24', date: '2026-11-24', label: 'GreenMart — weekly shop', category: 'groceries', amount: -121.55 },
  { id: 'n25', date: '2026-11-24', label: 'School books — Leo', category: 'kids', amount: -64.25 },
  { id: 'n26', date: '2026-11-25', label: 'Phone — family plan', category: 'utilities', amount: -84 },
  { id: 'n27', date: '2026-11-25', label: 'To car fund', category: 'savings', amount: -100 },
  { id: 'n28', date: '2026-11-26', label: 'Car insurance — monthly', category: 'transport', amount: -132 },
  { id: 'n29', date: '2026-11-26', label: 'Gym — Daniel', category: 'health', amount: -45 },
  { id: 'n30', date: '2026-11-27', label: 'Thanksgiving dinner groceries', category: 'dining', amount: -56.40 },
  { id: 'n31', date: '2026-11-27', label: 'Board game — family night', category: 'fun', amount: -28 },
  { id: 'n32', date: '2026-11-28', label: 'School trip — Sofia', category: 'kids', amount: -45 },
  // ---- October 2026 ----
  { id: 'o01', date: '2026-10-01', label: 'Maya — salary, Northside Clinic', category: 'income', amount: 4200 },
  { id: 'o02', date: '2026-10-01', label: 'Rent — Maple Street house', category: 'housing', amount: -1850 },
  { id: 'o03', date: '2026-10-03', label: 'GreenMart — weekly shop', category: 'groceries', amount: -174.60 },
  { id: 'o04', date: '2026-10-06', label: 'City Power — electricity', category: 'utilities', amount: -91.20 },
  { id: 'o05', date: '2026-10-09', label: 'GreenMart — weekly shop', category: 'groceries', amount: -158.30 },
  { id: 'o06', date: '2026-10-11', label: 'Internet — HomeNet', category: 'utilities', amount: -65 },
  { id: 'o07', date: '2026-10-12', label: 'Gas — Route 9 station', category: 'transport', amount: -49.80 },
  { id: 'o08', date: '2026-10-14', label: 'School lunches — October', category: 'kids', amount: -120 },
  { id: 'o09', date: '2026-10-15', label: 'Daniel — salary, Port Logistics', category: 'income', amount: 2650 },
  { id: 'o10', date: '2026-10-15', label: 'To emergency fund', category: 'savings', amount: -500 },
  { id: 'o11', date: '2026-10-17', label: 'GreenMart — weekly shop', category: 'groceries', amount: -132.40 },
  { id: 'o12', date: '2026-10-19', label: 'Dinner out — anniversary', category: 'dining', amount: -86.50 },
  { id: 'o13', date: '2026-10-22', label: 'Bus passes — Maya & Daniel', category: 'transport', amount: -96 },
  { id: 'o14', date: '2026-10-24', label: 'GreenMart — weekly shop', category: 'groceries', amount: -124.90 },
  { id: 'o15', date: '2026-10-25', label: 'Phone — family plan', category: 'utilities', amount: -84 },
  { id: 'o16', date: '2026-10-26', label: 'Car insurance — monthly', category: 'transport', amount: -132 },
  { id: 'o17', date: '2026-10-27', label: 'Soccer fees — Sofia', category: 'kids', amount: -85 },
  { id: 'o18', date: '2026-10-28', label: 'Movie night — cinema', category: 'fun', amount: -52 },
  { id: 'o19', date: '2026-10-29', label: 'Pharmacy — flu shots', category: 'health', amount: -58 },
  { id: 'o20', date: '2026-10-30', label: 'To vacation fund', category: 'savings', amount: -200 },
  // ---- September 2026 ----
  { id: 's01', date: '2026-09-01', label: 'Maya — salary, Northside Clinic', category: 'income', amount: 4200 },
  { id: 's02', date: '2026-09-01', label: 'Rent — Maple Street house', category: 'housing', amount: -1850 },
  { id: 's03', date: '2026-09-05', label: 'GreenMart — weekly shop', category: 'groceries', amount: -169.20 },
  { id: 's04', date: '2026-09-08', label: 'City Power — electricity', category: 'utilities', amount: -88.40 },
  { id: 's05', date: '2026-09-12', label: 'GreenMart — weekly shop', category: 'groceries', amount: -151.75 },
  { id: 's06', date: '2026-09-15', label: 'Daniel — salary, Port Logistics', category: 'income', amount: 2650 },
  { id: 's07', date: '2026-09-16', label: 'School supplies — both kids', category: 'kids', amount: -142.60 },
  { id: 's08', date: '2026-09-19', label: 'GreenMart — weekly shop', category: 'groceries', amount: -139.80 },
  { id: 's09', date: '2026-09-22', label: 'Gas — Route 9 station', category: 'transport', amount: -51.30 },
  { id: 's10', date: '2026-09-24', label: 'Dinner out — friends', category: 'dining', amount: -64.20 },
  { id: 's11', date: '2026-09-26', label: 'To emergency fund', category: 'savings', amount: -500 },
  { id: 's12', date: '2026-09-28', label: 'Streaming + movie night', category: 'fun', amount: -61.99 },
  // ---- August 2026 ----
  { id: 'a01', date: '2026-08-01', label: 'Maya — salary, Northside Clinic', category: 'income', amount: 4200 },
  { id: 'a02', date: '2026-08-01', label: 'Rent — Maple Street house', category: 'housing', amount: -1850 },
  { id: 'a03', date: '2026-08-04', label: 'GreenMart — weekly shop', category: 'groceries', amount: -172.10 },
  { id: 'a04', date: '2026-08-07', label: 'City Power — electricity', category: 'utilities', amount: -102.50 },
  { id: 'a05', date: '2026-08-11', label: 'GreenMart — weekly shop', category: 'groceries', amount: -146.90 },
  { id: 'a06', date: '2026-08-15', label: 'Daniel — salary, Port Logistics', category: 'income', amount: 2650 },
  { id: 'a07', date: '2026-08-18', label: 'Gas + bus passes', category: 'transport', amount: -143.20 },
  { id: 'a08', date: '2026-08-21', label: 'GreenMart — weekly shop', category: 'groceries', amount: -158.40 },
  { id: 'a09', date: '2026-08-23', label: 'Dinner out — birthday', category: 'dining', amount: -74.80 },
  { id: 'a10', date: '2026-08-26', label: 'To emergency fund', category: 'savings', amount: -500 },
  { id: 'a11', date: '2026-08-29', label: 'Kids — summer camp balance', category: 'kids', amount: -210 },
  { id: 'a12', date: '2026-08-30', label: 'Movie night + streaming', category: 'fun', amount: -58.99 },
];
