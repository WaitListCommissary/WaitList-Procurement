import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ClipboardList,
  Receipt,
  Database,
  History,
  Plus,
  Trash2,
  Copy,
  Check,
  Search,
  Upload,
  Sparkles,
  Store,
  TrendingDown,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Edit3,
  X,
  RefreshCw,
  ArrowRight,
  Layers,
  Calendar,
  ShoppingBag,
  FileText,
  ChevronDown,
  ChevronUp,
  Award,
  DollarSign,
  PlusCircle
} from 'lucide-react';

// ==========================================
// CONSTANTS & INITIAL DATA (RABBITALLEY)
// ==========================================

const CATEGORIES = [
  'Groceries Market',
  'Produce / Vegetables & Fruits',
  'Bar Orders',
  'Staff Meal',
  'Non-Food Supplies',
  'Commissary (Waitlist)'
];

const CATEGORY_COLORS = {
  'Groceries Market': 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  'Produce / Vegetables & Fruits': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  'Bar Orders': 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  'Staff Meal': 'bg-sky-500/15 text-sky-400 border-sky-500/30',
  'Non-Food Supplies': 'bg-zinc-500/20 text-zinc-300 border-zinc-500/30',
  'Commissary (Waitlist)': 'bg-orange-500/15 text-orange-400 border-orange-500/30'
};

const INITIAL_SUPPLIER_DB = [
  // Groceries Market
  { id: 'sp-1', itemName: 'Bulaklak', category: 'Groceries Market', unit: 'kg', price: 320, store: 'San Fernando Public Market', date: '2026-12-28' },
  { id: 'sp-2', itemName: 'Bulaklak', category: 'Groceries Market', unit: 'kg', price: 345, store: 'Savemore San Fernando', date: '2026-12-20' },
  { id: 'sp-3', itemName: 'Wings', category: 'Groceries Market', unit: 'box', price: 1850, store: 'Bounty Fresh Distributor SF', date: '2026-12-28' },
  { id: 'sp-4', itemName: 'Wings', category: 'Groceries Market', unit: 'box', price: 1980, store: 'S&R San Fernando', date: '2026-12-15' },
  { id: 'sp-5', itemName: 'Pata', category: 'Groceries Market', unit: 'pc', price: 420, store: 'San Fernando Public Market', date: '2026-12-28' },
  { id: 'sp-6', itemName: 'Fries', category: 'Groceries Market', unit: 'kg', price: 135, store: 'S&R San Fernando', date: '2026-12-26' },
  { id: 'sp-7', itemName: 'Fries', category: 'Groceries Market', unit: 'kg', price: 148, store: 'WalterMart San Fernando', date: '2026-12-18' },
  { id: 'sp-8', itemName: 'Nachos', category: 'Groceries Market', unit: 'bundle', price: 240, store: 'S&R San Fernando', date: '2026-12-26' },
  { id: 'sp-9', itemName: 'Cheese stick', category: 'Groceries Market', unit: 'pack', price: 165, store: 'San Fernando Public Market', date: '2026-12-28' },
  { id: 'sp-10', itemName: 'Ground beef', category: 'Groceries Market', unit: 'kg', price: 360, store: 'San Fernando Public Market', date: '2026-12-28' },
  { id: 'sp-11', itemName: 'Ground beef', category: 'Groceries Market', unit: 'kg', price: 395, store: 'Savemore San Fernando', date: '2026-12-19' },
  { id: 'sp-12', itemName: 'Paprika', category: 'Groceries Market', unit: 'bottle', price: 120, store: 'WalterMart San Fernando', date: '2026-12-22' },
  { id: 'sp-13', itemName: 'Soy sauce', category: 'Groceries Market', unit: 'gal', price: 185, store: 'Puregold San Fernando', date: '2026-12-26' },
  { id: 'sp-14', itemName: 'Cooking oil', category: 'Groceries Market', unit: 'gal', price: 390, store: 'Puregold San Fernando', date: '2026-12-26' },

  // Produce / Vegetables & Fruits
  { id: 'sp-15', itemName: 'White onion', category: 'Produce / Vegetables & Fruits', unit: 'kg', price: 140, store: 'San Fernando Public Market', date: '2026-12-28' },
  { id: 'sp-16', itemName: 'Sweet corn', category: 'Produce / Vegetables & Fruits', unit: 'kg', price: 95, store: 'San Fernando Public Market', date: '2026-12-28' },
  { id: 'sp-17', itemName: 'Peeled garlic', category: 'Produce / Vegetables & Fruits', unit: 'g', price: 0.25, store: 'San Fernando Public Market', date: '2026-12-28' },
  { id: 'sp-18', itemName: 'Green sili', category: 'Produce / Vegetables & Fruits', unit: 'g', price: 0.30, store: 'San Fernando Public Market', date: '2026-12-28' },

  // Bar Orders
  { id: 'sp-19', itemName: 'GSM Mojito', category: 'Bar Orders', unit: 'pc', price: 142, store: 'Puregold San Fernando', date: '2026-12-27' },
  { id: 'sp-20', itemName: 'GSM Mojito', category: 'Bar Orders', unit: 'pc', price: 155, store: 'WalterMart San Fernando', date: '2026-12-18' },
  { id: 'sp-21', itemName: 'Jose Cuervo 1L', category: 'Bar Orders', unit: 'pc', price: 1180, store: 'S&R San Fernando', date: '2026-12-26' },
  { id: 'sp-22', itemName: 'Jose Cuervo 1L', category: 'Bar Orders', unit: 'pc', price: 1290, store: 'Savemore San Fernando', date: '2026-12-10' },
  { id: 'sp-23', itemName: 'Grape Soju', category: 'Bar Orders', unit: 'btl', price: 98, store: 'Puregold San Fernando', date: '2026-12-27' },
  { id: 'sp-24', itemName: 'Grenadine', category: 'Bar Orders', unit: 'btl', price: 245, store: 'S&R San Fernando', date: '2026-12-26' },

  // Staff Meal
  { id: 'sp-25', itemName: 'Tocino', category: 'Staff Meal', unit: 'kg', price: 240, store: 'Pampanga\'s Best Outlet SF', date: '2026-12-28' },
  { id: 'sp-26', itemName: 'Hotdog', category: 'Staff Meal', unit: 'kg', price: 185, store: 'Puregold San Fernando', date: '2026-12-26' },
  { id: 'sp-27', itemName: 'Maling', category: 'Staff Meal', unit: 'can', price: 115, store: 'S&R San Fernando', date: '2026-12-26' },

  // Non-Food Supplies
  { id: 'sp-28', itemName: 'Dishwashing liquid', category: 'Non-Food Supplies', unit: 'kg', price: 85, store: 'Puregold San Fernando', date: '2026-12-27' },
  { id: 'sp-29', itemName: 'Garbage bags', category: 'Non-Food Supplies', unit: 'roll', price: 75, store: 'Puregold San Fernando', date: '2026-12-27' },
  { id: 'sp-30', itemName: 'Masking tape', category: 'Non-Food Supplies', unit: 'pc', price: 45, store: 'National Book Store SM SF', date: '2026-12-22' },

  // Commissary (Waitlist)
  { id: 'sp-31', itemName: 'Cream cheese', category: 'Commissary (Waitlist)', unit: 'g', price: 0.65, store: 'S&R San Fernando', date: '2026-12-26' },
  { id: 'sp-32', itemName: 'Sour cream', category: 'Commissary (Waitlist)', unit: 'L', price: 320, store: 'S&R San Fernando', date: '2026-12-26' },
  { id: 'sp-33', itemName: 'Sesame oil', category: 'Commissary (Waitlist)', unit: 'btl', price: 195, store: 'Savemore San Fernando', date: '2026-12-24' }
];

const INITIAL_MARKET_LIST = [
  // Groceries Market
  { id: 'ml-1', name: 'Bulaklak', qty: 5, unit: 'kg', category: 'Groceries Market', checked: false },
  { id: 'ml-2', name: 'Wings', qty: 1, unit: 'box', category: 'Groceries Market', checked: false },
  { id: 'ml-3', name: 'Pata', qty: 2, unit: 'pc', category: 'Groceries Market', checked: false },
  { id: 'ml-4', name: 'Fries', qty: 5, unit: 'kg', category: 'Groceries Market', checked: false },
  { id: 'ml-5', name: 'Nachos', qty: 1, unit: 'bundle', category: 'Groceries Market', checked: false },
  { id: 'ml-6', name: 'Cheese stick', qty: 2, unit: 'pack', category: 'Groceries Market', checked: false },
  { id: 'ml-7', name: 'Ground beef', qty: 1, unit: 'kg', category: 'Groceries Market', checked: false },
  { id: 'ml-8', name: 'Paprika', qty: 1, unit: 'bottle', category: 'Groceries Market', checked: false },
  { id: 'ml-9', name: 'Soy sauce', qty: 1, unit: 'gal', category: 'Groceries Market', checked: false },
  { id: 'ml-10', name: 'Cooking oil', qty: 1, unit: 'gal', category: 'Groceries Market', checked: false },
  // Produce
  { id: 'ml-11', name: 'White onion', qty: 1, unit: 'kg', category: 'Produce / Vegetables & Fruits', checked: false },
  { id: 'ml-12', name: 'Sweet corn', qty: 1, unit: 'kg', category: 'Produce / Vegetables & Fruits', checked: false },
  { id: 'ml-13', name: 'Peeled garlic', qty: 300, unit: 'g', category: 'Produce / Vegetables & Fruits', checked: false },
  { id: 'ml-14', name: 'Green sili', qty: 200, unit: 'g', category: 'Produce / Vegetables & Fruits', checked: false },
  // Bar Orders
  { id: 'ml-15', name: 'GSM Mojito', qty: 5, unit: 'pc', category: 'Bar Orders', checked: false },
  { id: 'ml-16', name: 'Jose Cuervo 1L', qty: 2, unit: 'pc', category: 'Bar Orders', checked: false },
  { id: 'ml-17', name: 'Grape Soju', qty: 8, unit: 'btl', category: 'Bar Orders', checked: false },
  { id: 'ml-18', name: 'Grenadine', qty: 1, unit: 'btl', category: 'Bar Orders', checked: false },
  // Staff Meal
  { id: 'ml-19', name: 'Tocino', qty: 7, unit: 'kg', category: 'Staff Meal', checked: false },
  { id: 'ml-20', name: 'Hotdog', qty: 2, unit: 'kg', category: 'Staff Meal', checked: false },
  { id: 'ml-21', name: 'Maling', qty: 6, unit: 'can', category: 'Staff Meal', checked: false },
  // Non-Food Supplies
  { id: 'ml-22', name: 'Dishwashing liquid', qty: 2, unit: 'kg', category: 'Non-Food Supplies', checked: false },
  { id: 'ml-23', name: 'Garbage bags', qty: 2, unit: 'roll', category: 'Non-Food Supplies', checked: false },
  { id: 'ml-24', name: 'Masking tape', qty: 1, unit: 'pc', category: 'Non-Food Supplies', checked: false },
  // Commissary (Waitlist)
  { id: 'ml-25', name: 'Cream cheese', qty: 500, unit: 'g', category: 'Commissary (Waitlist)', checked: false },
  { id: 'ml-26', name: 'Sour cream', qty: 1, unit: 'L', category: 'Commissary (Waitlist)', checked: false },
  { id: 'ml-27', name: 'Sesame oil', qty: 1, unit: 'btl', category: 'Commissary (Waitlist)', checked: false }
];

const INITIAL_RECEIPTS = [
  {
    id: 'rc-101',
    store: 'San Fernando Public Market',
    date: '2026-12-28',
    total: 3535,
    items: [
      { name: 'Bulaklak', qty: 5, unit: 'kg', unitPrice: 320, category: 'Groceries Market' },
      { name: 'Pata', qty: 2, unit: 'pc', unitPrice: 420, category: 'Groceries Market' },
      { name: 'Cheese stick', qty: 2, unit: 'pack', unitPrice: 165, category: 'Groceries Market' },
      { name: 'Ground beef', qty: 1, unit: 'kg', unitPrice: 360, category: 'Groceries Market' },
      { name: 'White onion', qty: 1, unit: 'kg', unitPrice: 140, category: 'Produce / Vegetables & Fruits' },
      { name: 'Sweet corn', qty: 1, unit: 'kg', unitPrice: 95, category: 'Produce / Vegetables & Fruits' },
      { name: 'Peeled garlic', qty: 300, unit: 'g', unitPrice: 0.25, category: 'Produce / Vegetables & Fruits' },
      { name: 'Green sili', qty: 200, unit: 'g', unitPrice: 0.30, category: 'Produce / Vegetables & Fruits' }
    ]
  },
  {
    id: 'rc-102',
    store: 'S&R San Fernando',
    date: '2026-12-28',
    total: 4865,
    items: [
      { name: 'Fries', qty: 5, unit: 'kg', unitPrice: 135, category: 'Groceries Market' },
      { name: 'Nachos', qty: 1, unit: 'bundle', unitPrice: 240, category: 'Groceries Market' },
      { name: 'Jose Cuervo 1L', qty: 2, unit: 'pc', unitPrice: 1180, category: 'Bar Orders' },
      { name: 'Grenadine', qty: 1, unit: 'btl', unitPrice: 245, category: 'Bar Orders' },
      { name: 'Maling', qty: 6, unit: 'can', unitPrice: 115, category: 'Staff Meal' },
      { name: 'Cream cheese', qty: 500, unit: 'g', unitPrice: 0.65, category: 'Commissary (Waitlist)' },
      { name: 'Sour cream', qty: 1, unit: 'L', unitPrice: 320, category: 'Commissary (Waitlist)' }
    ]
  }
];

const INITIAL_HISTORY_RUNS = [
  {
    id: 'run-2026-12-28',
    title: 'New Year Prep Run — Dec 28, 2026',
    date: '2026-12-28',
    status: 'Active',
    budgetRequested: 14712,
    actualSpend: 8400,
    itemCount: 27,
    receiptCount: 2,
    items: INITIAL_MARKET_LIST
  },
  {
    id: 'run-2026-12-21',
    title: 'Weekend Rush Restock — Dec 21, 2026',
    date: '2026-12-21',
    status: 'Closed',
    budgetRequested: 12450,
    actualSpend: 11980,
    itemCount: 22,
    receiptCount: 3,
    items: INITIAL_MARKET_LIST.slice(0, 14)
  },
  {
    id: 'run-2026-12-14',
    title: 'Mid-Month Commissary & Bar — Dec 14, 2026',
    date: '2026-12-14',
    status: 'Closed',
    budgetRequested: 9800,
    actualSpend: 10240,
    itemCount: 18,
    receiptCount: 2,
    items: INITIAL_MARKET_LIST.slice(10, 22)
  }
];

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

const formatPHP = (value) => {
  const num = Number(value) || 0;
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(num);
};

const guessCategory = (name) => {
  const lower = name.toLowerCase();
  if (/onion|garlic|sili|corn|kalamansi|calamansi|tomato|lettuce|cucumber|potato|carrot|lemon|lime|ginger|cabbage/.test(lower)) {
    return 'Produce / Vegetables & Fruits';
  }
  if (/gsm|mojito|cuervo|soju|grenadine|gin|vodka|rum|whiskey|beer|liquor|syrup|tonic|soda|tequila|brandy|wine/.test(lower)) {
    return 'Bar Orders';
  }
  if (/tocino|hotdog|maling|rice|sardines|egg|longganisa|noodles|corned beef|tapa/.test(lower)) {
    return 'Staff Meal';
  }
  if (/dishwashing|garbage|masking|tape|tissue|soap|sponge|gloves|foil|cling|detergent|bleach|bag|napkin/.test(lower)) {
    return 'Non-Food Supplies';
  }
  if (/cream cheese|sour cream|sesame|butter|heavy cream|mozzarella|parmesan|waffle|syrup|vanilla|matcha/.test(lower)) {
    return 'Commissary (Waitlist)';
  }
  return 'Groceries Market';
};

// Smart local fallback parser for raw market lists
const parseRawMarketListLocal = (rawText) => {
  const tokens = rawText
    .split(/[\n,;]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  return tokens.map((line, idx) => {
    // Match patterns like "bulaklak 5kg", "GSM Mojito 5 pcs", "Cooking oil 1 gal", "pata 2 pc"
    const match = line.match(/^(.*?)\s+(\d+(?:\.\d+)?)\s*(kg|g|l|ml|pc|pcs|pack|packs|box|boxes|btl|bottle|bottles|gal|roll|rolls|can|cans|bundle|bundles)?$/i);
    if (match) {
      let name = match[1].trim();
      const qty = parseFloat(match[2]);
      let unit = (match[3] || 'pc').toLowerCase();
      if (unit === 'pcs') unit = 'pc';
      if (unit === 'bottles') unit = 'btl';
      if (unit === 'packs') unit = 'pack';
      if (unit === 'boxes') unit = 'box';
      if (unit === 'rolls') unit = 'roll';
      if (unit === 'cans') unit = 'can';
      if (unit === 'bundles') unit = 'bundle';
      if (unit === 'l') unit = 'L';
      if (unit === 'ml') unit = 'mL';

      name = name.charAt(0).toUpperCase() + name.slice(1);
      return {
        id: `ml-new-${Date.now()}-${idx}`,
        name,
        qty,
        unit,
        category: guessCategory(name),
        checked: false
      };
    }

    const name = line.charAt(0).toUpperCase() + line.slice(1);
    return {
      id: `ml-new-${Date.now()}-${idx}`,
      name,
      qty: 1,
      unit: 'pc',
      category: guessCategory(name),
      checked: false
    };
  });
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function App() {
  const [activeTab, setActiveTab] = useState('market'); // 'market' | 'receipts' | 'database' | 'history'
  const [marketList, setMarketList] = useState(INITIAL_MARKET_LIST);
  const [supplierDb, setSupplierDb] = useState(INITIAL_SUPPLIER_DB);
  const [receipts, setReceipts] = useState(INITIAL_RECEIPTS);
  const [historyRuns, setHistoryRuns] = useState(INITIAL_HISTORY_RUNS);
  const [activeRunTitle, setActiveRunTitle] = useState('New Year Prep Run — Dec 28, 2026');

  // Notifications / Toast
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  // Tab 1: Raw input parser state
  const [rawInput, setRawInput] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [copiedKeep, setCopiedKeep] = useState(false);
  const [collapsedCategories, setCollapsedCategories] = useState({});

  // Tab 2: Receipt upload & manual entry state
  const [isScanning, setIsScanning] = useState(false);
  const [scanPreview, setScanPreview] = useState(null);
  const [receiptDraft, setReceiptDraft] = useState({
    store: '',
    date: new Date().toISOString().split('T')[0],
    items: [{ name: '', qty: 1, unit: 'pc', unitPrice: 0, category: 'Groceries Market' }]
  });
  const [copiedReport, setCopiedReport] = useState(false);
  const fileInputRef = useRef(null);

  // Tab 3: Price DB filters & modal
  const [dbSearch, setDbSearch] = useState('');
  const [dbCategoryFilter, setDbCategoryFilter] = useState('All');
  const [dbModalOpen, setDbModalOpen] = useState(false);
  const [editingDbItem, setEditingDbItem] = useState(null);

  // ==========================================
  // COMPUTED DATA: BEST PRICES & TOTALS
  // ==========================================

  // Map of lowercase item name -> { bestPrice, bestStore, unit, lastDate, allEntries }
  const bestPriceMap = useMemo(() => {
    const map = {};
    supplierDb.forEach((entry) => {
      const key = entry.itemName.trim().toLowerCase();
      if (!map[key]) {
        map[key] = {
          bestPrice: entry.price,
          bestStore: entry.store,
          unit: entry.unit,
          date: entry.date,
          category: entry.category,
          entries: [entry]
        };
      } else {
        map[key].entries.push(entry);
        if (entry.price < map[key].bestPrice) {
          map[key].bestPrice = entry.price;
          map[key].bestStore = entry.store;
          map[key].unit = entry.unit;
          map[key].date = entry.date;
        }
      }
    });
    return map;
  }, [supplierDb]);

  // Enrich market list with estimated pricing from Supplier DB
  const enrichedMarketList = useMemo(() => {
    return marketList.map((item) => {
      const key = item.name.trim().toLowerCase();
      const match = bestPriceMap[key];
      const estUnitPrice = match ? match.bestPrice : 0;
      const bestStore = match ? match.bestStore : 'Unassigned';
      const estLineTotal = estUnitPrice * (Number(item.qty) || 0);
      return {
        ...item,
        estUnitPrice,
        bestStore,
        estLineTotal,
        hasDbMatch: !!match
      };
    });
  }, [marketList, bestPriceMap]);

  // Category totals for Budget Request
  const budgetByCategory = useMemo(() => {
    const totals = {};
    CATEGORIES.forEach((cat) => (totals[cat] = 0));
    enrichedMarketList.forEach((item) => {
      totals[item.category] = (totals[item.category] || 0) + item.estLineTotal;
    });
    return totals;
  }, [enrichedMarketList]);

  const totalBudgetRequest = useMemo(() => {
    return enrichedMarketList.reduce((acc, item) => acc + item.estLineTotal, 0);
  }, [enrichedMarketList]);

  // Category totals for Actual Spend from Receipts
  const actualByCategory = useMemo(() => {
    const totals = {};
    CATEGORIES.forEach((cat) => (totals[cat] = 0));
    receipts.forEach((rc) => {
      rc.items.forEach((item) => {
        const line = (Number(item.qty) || 0) * (Number(item.unitPrice) || 0);
        const cat = item.category || guessCategory(item.name);
        totals[cat] = (totals[cat] || 0) + line;
      });
    });
    return totals;
  }, [receipts]);

  const totalActualSpend = useMemo(() => {
    return receipts.reduce((acc, rc) => acc + (Number(rc.total) || 0), 0);
  }, [receipts]);

  const budgetVariance = totalBudgetRequest - totalActualSpend;

  // ==========================================
  // HANDLERS: TAB 1 (MARKET LIST)
  // ==========================================

  const handleParseMarketList = async () => {
    if (!rawInput.trim()) {
      showToast('Please paste or type your market list first.', 'error');
      return;
    }
    setIsParsing(true);
    try {
      const apiKey = '';
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
      const prompt = `Parse this raw restaurant market list into a JSON array of items. For each item, extract: name, qty (number), unit (prefer kg, g, L, mL, pc, pack, btl, box, gal, roll, can, bundle), and category (must be exactly one of: ${CATEGORIES.join(', ')}).\n\nRaw list:\n${rawInput}`;

      const payload = {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                name: { type: 'STRING' },
                qty: { type: 'NUMBER' },
                unit: { type: 'STRING' },
                category: { type: 'STRING' }
              }
            }
          }
        }
      };

      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const parsed = JSON.parse(text).map((item, idx) => ({
            id: `ml-ai-${Date.now()}-${idx}`,
            name: item.name,
            qty: Number(item.qty) || 1,
            unit: item.unit || 'pc',
            category: CATEGORIES.includes(item.category) ? item.category : guessCategory(item.name),
            checked: false
          }));
          setMarketList((prev) => [...prev, ...parsed]);
          setRawInput('');
          showToast(`Parsed ${parsed.length} items with AI into your checklist!`);
          setIsParsing(false);
          return;
        }
      }
      throw new Error('Fallback to local parser');
    } catch {
      const localParsed = parseRawMarketListLocal(rawInput);
      setMarketList((prev) => [...prev, ...localParsed]);
      setRawInput('');
      showToast(`Parsed ${localParsed.length} items into your checklist!`);
    } finally {
      setIsParsing(false);
    }
  };

  const toggleItemChecked = (id) => {
    setMarketList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const updateMarketItemQty = (id, newQty) => {
    const val = Math.max(0, Number(newQty) || 0);
    setMarketList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: val } : item))
    );
  };

  const deleteMarketItem = (id) => {
    setMarketList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCopyForKeep = () => {
    let lines = [`📋 ${activeRunTitle} — RabbitAlley & Waitlist`, `Total Est. Budget: ${formatPHP(totalBudgetRequest)}`, ''];
    CATEGORIES.forEach((cat) => {
      const catItems = enrichedMarketList.filter((i) => i.category === cat);
      if (catItems.length > 0) {
        lines.push(`【 ${cat.toUpperCase()} 】 — ${formatPHP(budgetByCategory[cat])}`);
        catItems.forEach((i) => {
          const check = i.checked ? '☑' : '☐';
          lines.push(`${check} ${i.name} — ${i.qty} ${i.unit} (${formatPHP(i.estLineTotal)} @ ${i.bestStore})`);
        });
        lines.push('');
      }
    });
    navigator.clipboard.writeText(lines.join('\n')).then(() => {
      setCopiedKeep(true);
      showToast('Copied formatted checklist for Google Keep!');
      setTimeout(() => setCopiedKeep(false), 2500);
    });
  };

  // ==========================================
  // HANDLERS: TAB 2 (RECEIPTS & TALLY)
  // ==========================================

  const handleReceiptImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (ev) => {
      const dataUrl = ev.target.result;
      setScanPreview(dataUrl);
      const base64 = dataUrl.split(',')[1];
      setIsScanning(true);

      try {
        const apiKey = '';
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
        const prompt = `Extract receipt details from this image into JSON with keys: store (string), date (YYYY-MM-DD), items (array of { name, qty, unit, unitPrice, category }). Categories must be one of: ${CATEGORIES.join(', ')}.`;

        const payload = {
          contents: [
            {
              role: 'user',
              parts: [
                { text: prompt },
                { inlineData: { mimeType: file.type || 'image/jpeg', data: base64 } }
              ]
            }
          ],
          generationConfig: { responseMimeType: 'application/json' }
        };

        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            const parsed = JSON.parse(text);
            setReceiptDraft({
              store: parsed.store || 'San Fernando Supplier',
              date: parsed.date || new Date().toISOString().split('T')[0],
              items: (parsed.items || []).map((it) => ({
                name: it.name || '',
                qty: Number(it.qty) || 1,
                unit: it.unit || 'pc',
                unitPrice: Number(it.unitPrice) || 0,
                category: CATEGORIES.includes(it.category) ? it.category : guessCategory(it.name || '')
              }))
            });
            showToast('Receipt scanned! Please review and save below.');
            setIsScanning(false);
            return;
          }
        }
        throw new Error('Could not scan receipt automatically');
      } catch {
        showToast('Image attached! Please verify or enter the items manually.', 'info');
      } finally {
        setIsScanning(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const addDraftItem = () => {
    setReceiptDraft((prev) => ({
      ...prev,
      items: [...prev.items, { name: '', qty: 1, unit: 'pc', unitPrice: 0, category: 'Groceries Market' }]
    }));
  };

  const updateDraftItem = (idx, field, value) => {
    setReceiptDraft((prev) => {
      const updated = [...prev.items];
      updated[idx] = { ...updated[idx], [field]: value };
      return { ...prev, items: updated };
    });
  };

  const removeDraftItem = (idx) => {
    setReceiptDraft((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== idx)
    }));
  };

  const handleSaveReceipt = () => {
    if (!receiptDraft.store.trim()) {
      showToast('Please enter the store / supplier name.', 'error');
      return;
    }
    const validItems = receiptDraft.items.filter((i) => i.name.trim());
    if (validItems.length === 0) {
      showToast('Please add at least one item to the receipt.', 'error');
      return;
    }
    const total = validItems.reduce((sum, i) => sum + (Number(i.qty) || 0) * (Number(i.unitPrice) || 0), 0);

    const newReceipt = {
      id: `rc-${Date.now()}`,
      store: receiptDraft.store.trim(),
      date: receiptDraft.date,
      total,
      items: validItems
    };

    setReceipts((prev) => [newReceipt, ...prev]);

    // Auto-update Supplier Price Database with new unit prices
    const newDbEntries = validItems.map((it, idx) => ({
      id: `sp-auto-${Date.now()}-${idx}`,
      itemName: it.name.trim(),
      category: it.category || guessCategory(it.name),
      unit: it.unit || 'pc',
      price: Number(it.unitPrice) || 0,
      store: receiptDraft.store.trim(),
      date: receiptDraft.date
    }));
    setSupplierDb((prev) => [...newDbEntries, ...prev]);

    // Reset draft
    setReceiptDraft({
      store: '',
      date: new Date().toISOString().split('T')[0],
      items: [{ name: '', qty: 1, unit: 'pc', unitPrice: 0, category: 'Groceries Market' }]
    });
    setScanPreview(null);
    showToast(`Receipt saved (${formatPHP(total)}) & Supplier Price DB updated!`);
  };

  const handleCopyReport = () => {
    const statusText =
      budgetVariance >= 0
        ? `LEFTOVER BUDGET: ${formatPHP(budgetVariance)} remaining`
        : `OVER BUDGET: ${formatPHP(Math.abs(budgetVariance))} additional needed`;

    let lines = [
      `📊 PROCUREMENT EXPENSE REPORT — RabbitAlley & Waitlist`,
      `Run: ${activeRunTitle}`,
      `Date: ${new Date().toISOString().split('T')[0]}`,
      `----------------------------------------`,
      `Total Budget Requested: ${formatPHP(totalBudgetRequest)}`,
      `Total Actual Spend:     ${formatPHP(totalActualSpend)}`,
      `Status: ${statusText}`,
      `----------------------------------------`,
      `CATEGORY BREAKDOWN:`
    ];
    CATEGORIES.forEach((cat) => {
      const req = budgetByCategory[cat] || 0;
      const act = actualByCategory[cat] || 0;
      if (req > 0 || act > 0) {
        const diff = req - act;
        lines.push(`• ${cat}: Est ${formatPHP(req)} | Actual ${formatPHP(act)} | Var ${diff >= 0 ? '+' : ''}${formatPHP(diff)}`);
      }
    });
    lines.push('', `RECEIPTS LOGGED (${receipts.length}):`);
    receipts.forEach((r) => {
      lines.push(`• ${r.date} — ${r.store}: ${formatPHP(r.total)} (${r.items.length} items)`);
    });

    navigator.clipboard.writeText(lines.join('\n')).then(() => {
      setCopiedReport(true);
      showToast('Expense report copied to clipboard!');
      setTimeout(() => setCopiedReport(false), 2500);
    });
  };

  // ==========================================
  // HANDLERS: TAB 3 (PRICE DATABASE)
  // ==========================================

  const filteredDb = useMemo(() => {
    return supplierDb.filter((entry) => {
      const matchesSearch =
        entry.itemName.toLowerCase().includes(dbSearch.toLowerCase()) ||
        entry.store.toLowerCase().includes(dbSearch.toLowerCase());
      const matchesCat = dbCategoryFilter === 'All' || entry.category === dbCategoryFilter;
      return matchesSearch && matchesCat;
    });
  }, [supplierDb, dbSearch, dbCategoryFilter]);

  const handleSaveDbEntry = (e) => {
    e.preventDefault();
    if (!editingDbItem?.itemName?.trim() || !editingDbItem?.store?.trim()) return;
    if (editingDbItem.id) {
      setSupplierDb((prev) => prev.map((it) => (it.id === editingDbItem.id ? editingDbItem : it)));
      showToast('Supplier price updated.');
    } else {
      setSupplierDb((prev) => [
        { ...editingDbItem, id: `sp-${Date.now()}`, price: Number(editingDbItem.price) || 0 },
        ...prev
      ]);
      showToast('New supplier price added.');
    }
    setDbModalOpen(false);
    setEditingDbItem(null);
  };

  const handleDeleteDbEntry = (id) => {
    setSupplierDb((prev) => prev.filter((it) => it.id !== id));
    showToast('Price entry removed.');
  };

  // ==========================================
  // HANDLERS: TAB 4 (HISTORY)
  // ==========================================

  const handleStartNewRun = () => {
    const today = new Date().toISOString().split('T')[0];
    const newTitle = `Procurement Run — ${today}`;
    setHistoryRuns((prev) => [
      {
        id: `run-${Date.now()}`,
        title: activeRunTitle,
        date: today,
        status: 'Closed',
        budgetRequested: totalBudgetRequest,
        actualSpend: totalActualSpend,
        itemCount: marketList.length,
        receiptCount: receipts.length,
        items: marketList
      },
      ...prev
    ]);
    setActiveRunTitle(newTitle);
    setMarketList([]);
    setReceipts([]);
    setActiveTab('market');
    showToast('Started a fresh procurement run!');
  };

  const handleDuplicateRun = (run) => {
    const today = new Date().toISOString().split('T')[0];
    setActiveRunTitle(`Copy of ${run.title} (${today})`);
    setMarketList(
      (run.items || INITIAL_MARKET_LIST).map((it, idx) => ({
        ...it,
        id: `ml-dup-${Date.now()}-${idx}`,
        checked: false
      }))
    );
    setReceipts([]);
    setActiveTab('market');
    showToast(`Loaded "${run.title}" into active Market List!`);
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="min-h-screen bg-[#141416] text-zinc-100 font-sans selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Industrial Navigation Header */}
      <header className="sticky top-0 z-30 bg-[#18181b]/95 backdrop-blur border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-3.5 gap-3">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-900/20 border border-amber-400/30">
                <ShoppingBag className="w-5 h-5 text-zinc-950 stroke-[2.2]" />
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-zinc-100 flex items-center gap-2">
                  RabbitAlley <span className="text-amber-500 font-light">×</span> Waitlist
                </h1>
                <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium">
                  Budget & Procurement Console • San Fernando, Pampanga
                </p>
              </div>
            </div>

            {/* Quick KPI Pill */}
            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              <div className="px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 flex items-center gap-2">
                <span className="text-[11px] uppercase tracking-wider text-zinc-400">Active Budget</span>
                <span className="text-sm font-mono font-semibold text-amber-400">
                  {formatPHP(totalBudgetRequest)}
                </span>
              </div>
              <div
                className={`px-3 py-1.5 rounded-md border flex items-center gap-2 ${
                  budgetVariance >= 0
                    ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-400'
                    : 'bg-rose-950/40 border-rose-500/30 text-rose-400'
                }`}
              >
                <span className="text-[11px] uppercase tracking-wider opacity-80">
                  {budgetVariance >= 0 ? 'Leftover' : 'Over'}
                </span>
                <span className="text-sm font-mono font-semibold">
                  {formatPHP(Math.abs(budgetVariance))}
                </span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <nav className="flex space-x-1 overflow-x-auto pb-0 -mb-px scrollbar-none">
            {[
              { id: 'market', label: 'Market List', icon: ClipboardList },
              { id: 'receipts', label: 'Receipts & Tally', icon: Receipt },
              { id: 'database', label: 'Price Database', icon: Database },
              { id: 'history', label: 'History / Runs', icon: History }
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    active
                      ? 'border-amber-500 text-amber-400 bg-amber-500/5'
                      : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div
            className={`px-4 py-3 rounded-lg shadow-xl border flex items-center gap-2.5 text-sm font-medium ${
              toast.type === 'error'
                ? 'bg-rose-950 border-rose-500/40 text-rose-200'
                : 'bg-zinc-900 border-amber-500/40 text-amber-200'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-rose-400" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
            )}
            {toast.message}
          </div>
        </div>
      )}

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* ==========================================
            TAB 1: MARKET LIST & KEEP-NOTES CHECKLIST
        ========================================== */}
        {activeTab === 'market' && (
          <div className="space-y-6">
            {/* Run Banner & Parser Input */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Quick Paste Input */}
              <div className="lg:col-span-7 bg-[#1c1c1f] border border-zinc-800 rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h2 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      Quick Market List Parser
                    </h2>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Paste your raw order list separated by commas or new lines. Prices & stores match automatically.
                    </p>
                  </div>
                </div>
                <textarea
                  value={rawInput}
                  onChange={(e) => setRawInput(e.target.value)}
                  rows={3}
                  placeholder="Example: bulaklak 5kg, wings 1 box, pata 2 pc, fries 5kg, white onion 1kg, GSM Mojito 5 pcs..."
                  className="w-full rounded-lg bg-[#141416] border border-zinc-700/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500/70 focus:ring-1 focus:ring-amber-500/30 transition"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <button
                    onClick={handleParseMarketList}
                    disabled={isParsing}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-sm font-semibold transition shadow-sm disabled:opacity-60"
                  >
                    {isParsing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                    {isParsing ? 'Parsing...' : 'Parse into Checklist'}
                  </button>

                  <button
                    onClick={handleCopyForKeep}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 text-sm font-medium transition"
                  >
                    {copiedKeep ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    {copiedKeep ? 'Copied for Keep!' : 'Copy for Google Keep'}
                  </button>
                </div>
              </div>

              {/* Budget Request Summary Card */}
              <div className="lg:col-span-5 bg-[#1c1c1f] border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider">
                      Budget Request Summary
                    </h2>
                    <span className="text-xs px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 font-mono">
                      {marketList.length} items
                    </span>
                  </div>
                  <div className="space-y-2">
                    {CATEGORIES.map((cat) => {
                      const amt = budgetByCategory[cat] || 0;
                      const pct = totalBudgetRequest > 0 ? (amt / totalBudgetRequest) * 100 : 0;
                      return (
                        <div key={cat} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-zinc-400 truncate pr-2">{cat}</span>
                            <span className="font-mono text-zinc-200">{formatPHP(amt)}</span>
                          </div>
                          <div className="w-full h-1.5 bg-zinc-800/90 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-amber-500/80 rounded-full transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-zinc-400 font-medium">
                    Total Est. Budget
                  </span>
                  <span className="text-xl font-mono font-bold text-amber-400">
                    {formatPHP(totalBudgetRequest)}
                  </span>
                </div>
              </div>
            </div>

            {/* Categorized Keep-Notes Checklists */}
            <div className="space-y-4">
              {CATEGORIES.map((cat) => {
                const items = enrichedMarketList.filter((i) => i.category === cat);
                if (items.length === 0) return null;
                const isCollapsed = collapsedCategories[cat];
                const checkedCount = items.filter((i) => i.checked).length;

                return (
                  <div
                    key={cat}
                    className="bg-[#1c1c1f] border border-zinc-800 rounded-xl overflow-hidden"
                  >
                    <button
                      onClick={() =>
                        setCollapsedCategories((prev) => ({ ...prev, [cat]: !prev[cat] }))
                      }
                      className="w-full px-5 py-3.5 flex items-center justify-between bg-zinc-900/60 hover:bg-zinc-900 transition border-b border-zinc-800/80"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${CATEGORY_COLORS[cat]}`}>
                          {cat}
                        </span>
                        <span className="text-xs text-zinc-400 font-mono">
                          {checkedCount}/{items.length} checked
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-mono font-semibold text-zinc-200">
                          {formatPHP(budgetByCategory[cat])}
                        </span>
                        {isCollapsed ? (
                          <ChevronDown className="w-4 h-4 text-zinc-400" />
                        ) : (
                          <ChevronUp className="w-4 h-4 text-zinc-400" />
                        )}
                      </div>
                    </button>

                    {!isCollapsed && (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-zinc-800/60 text-[11px] uppercase tracking-wider text-zinc-500">
                              <th className="py-2.5 px-4 w-10">Done</th>
                              <th className="py-2.5 px-4">Item</th>
                              <th className="py-2.5 px-4 w-28">Qty</th>
                              <th className="py-2.5 px-4">Best Store / Supplier</th>
                              <th className="py-2.5 px-4 text-right">Est. Unit Price</th>
                              <th className="py-2.5 px-4 text-right">Line Total</th>
                              <th className="py-2.5 px-4 w-12"></th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-zinc-800/50 text-sm">
                            {items.map((item) => (
                              <tr
                                key={item.id}
                                className={`transition-colors hover:bg-zinc-800/30 ${
                                  item.checked ? 'opacity-55 bg-zinc-900/30' : ''
                                }`}
                              >
                                <td className="py-2.5 px-4">
                                  <button
                                    onClick={() => toggleItemChecked(item.id)}
                                    className={`w-5 h-5 rounded border flex items-center justify-center transition ${
                                      item.checked
                                        ? 'bg-amber-500 border-amber-500 text-zinc-950'
                                        : 'border-zinc-600 hover:border-amber-400'
                                    }`}
                                  >
                                    {item.checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                                  </button>
                                </td>
                                <td className="py-2.5 px-4 font-medium text-zinc-100">
                                  <span className={item.checked ? 'line-through text-zinc-400' : ''}>
                                    {item.name}
                                  </span>
                                </td>
                                <td className="py-2.5 px-4">
                                  <div className="flex items-center gap-1.5">
                                    <input
                                      type="number"
                                      min="0"
                                      step="any"
                                      value={item.qty}
                                      onChange={(e) => updateMarketItemQty(item.id, e.target.value)}
                                      className="w-16 px-2 py-1 rounded bg-zinc-900 border border-zinc-700 text-zinc-100 font-mono text-xs focus:outline-none focus:border-amber-500"
                                    />
                                    <span className="text-xs text-zinc-400">{item.unit}</span>
                                  </div>
                                </td>
                                <td className="py-2.5 px-4">
                                  <div className="flex items-center gap-1.5 text-xs text-zinc-300">
                                    <Store className="w-3.5 h-3.5 text-amber-500/80 shrink-0" />
                                    <span className="truncate max-w-[200px]">{item.bestStore}</span>
                                  </div>
                                </td>
                                <td className="py-2.5 px-4 text-right font-mono text-xs text-zinc-300">
                                  {item.hasDbMatch ? formatPHP(item.estUnitPrice) : '—'}
                                </td>
                                <td className="py-2.5 px-4 text-right font-mono font-semibold text-amber-300">
                                  {formatPHP(item.estLineTotal)}
                                </td>
                                <td className="py-2.5 px-4 text-right">
                                  <button
                                    onClick={() => deleteMarketItem(item.id)}
                                    className="text-zinc-500 hover:text-rose-400 transition p-1"
                                    title="Remove item"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 2: RECEIPTS & EXPENSE TALLY
        ========================================== */}
        {activeTab === 'receipts' && (
          <div className="space-y-6">
            {/* Prominent Budget vs Actual Status Banner */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#1c1c1f] border border-zinc-800 rounded-xl p-5">
                <p className="text-xs uppercase tracking-wider text-zinc-400 font-medium">
                  Active Budget Request
                </p>
                <p className="text-2xl font-mono font-bold text-zinc-100 mt-1">
                  {formatPHP(totalBudgetRequest)}
                </p>
                <p className="text-xs text-zinc-500 mt-1">{marketList.length} planned items</p>
              </div>

              <div className="bg-[#1c1c1f] border border-zinc-800 rounded-xl p-5">
                <p className="text-xs uppercase tracking-wider text-zinc-400 font-medium">
                  Total Actual Spend
                </p>
                <p className="text-2xl font-mono font-bold text-amber-400 mt-1">
                  {formatPHP(totalActualSpend)}
                </p>
                <p className="text-xs text-zinc-500 mt-1">{receipts.length} receipts logged</p>
              </div>

              <div
                className={`rounded-xl p-5 border flex flex-col justify-between ${
                  budgetVariance >= 0
                    ? 'bg-emerald-950/30 border-emerald-500/40'
                    : 'bg-rose-950/30 border-rose-500/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p
                    className={`text-xs uppercase tracking-wider font-semibold ${
                      budgetVariance >= 0 ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {budgetVariance >= 0 ? 'Leftover Budget' : 'Over Budget — Request Additional'}
                  </p>
                  {budgetVariance >= 0 ? (
                    <TrendingDown className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <TrendingUp className="w-5 h-5 text-rose-400" />
                  )}
                </div>
                <p
                  className={`text-2xl font-mono font-bold mt-1 ${
                    budgetVariance >= 0 ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {formatPHP(Math.abs(budgetVariance))}
                </p>
                <p className="text-xs text-zinc-400 mt-1">
                  {budgetVariance >= 0 ? 'remaining for this run' : 'needed to cover receipts'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Receipt Scanner & Manual Entry Form */}
              <div className="lg:col-span-7 bg-[#1c1c1f] border border-zinc-800 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-100 flex items-center gap-2">
                    <Upload className="w-4 h-4 text-amber-400" />
                    Scan Receipt or Enter Manually
                  </h2>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleReceiptImageUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isScanning}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs font-medium text-amber-300 transition"
                  >
                    {isScanning ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    {isScanning ? 'Scanning Receipt...' : 'Upload Receipt Photo'}
                  </button>
                </div>

                {scanPreview && (
                  <div className="relative rounded-lg overflow-hidden border border-zinc-700 bg-zinc-900 max-h-40 flex items-center justify-center">
                    <img src={scanPreview} alt="Receipt preview" className="object-contain max-h-40" />
                    <button
                      onClick={() => setScanPreview(null)}
                      className="absolute top-2 right-2 p-1 rounded-full bg-zinc-950/80 text-zinc-300 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-1">
                      Store / Supplier
                    </label>
                    <input
                      type="text"
                      value={receiptDraft.store}
                      onChange={(e) => setReceiptDraft((p) => ({ ...p, store: e.target.value }))}
                      placeholder="e.g., Puregold San Fernando"
                      className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-1">
                      Date
                    </label>
                    <input
                      type="date"
                      value={receiptDraft.date}
                      onChange={(e) => setReceiptDraft((p) => ({ ...p, date: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-wider text-zinc-400">
                      Line Items
                    </span>
                    <button
                      onClick={addDraftItem}
                      className="text-xs text-amber-400 hover:text-amber-300 inline-flex items-center gap-1"
                    >
                      <PlusCircle className="w-3.5 h-3.5" /> Add Row
                    </button>
                  </div>

                  {receiptDraft.items.map((row, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                      <input
                        type="text"
                        placeholder="Item name"
                        value={row.name}
                        onChange={(e) => updateDraftItem(idx, 'name', e.target.value)}
                        className="col-span-4 px-2.5 py-1.5 rounded bg-zinc-900 border border-zinc-700 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                      />
                      <input
                        type="number"
                        step="any"
                        placeholder="Qty"
                        value={row.qty}
                        onChange={(e) => updateDraftItem(idx, 'qty', e.target.value)}
                        className="col-span-2 px-2 py-1.5 rounded bg-zinc-900 border border-zinc-700 text-xs text-zinc-100 font-mono focus:outline-none focus:border-amber-500"
                      />
                      <input
                        type="text"
                        placeholder="Unit"
                        value={row.unit}
                        onChange={(e) => updateDraftItem(idx, 'unit', e.target.value)}
                        className="col-span-2 px-2 py-1.5 rounded bg-zinc-900 border border-zinc-700 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                      />
                      <input
                        type="number"
                        step="any"
                        placeholder="₱ Unit"
                        value={row.unitPrice}
                        onChange={(e) => updateDraftItem(idx, 'unitPrice', e.target.value)}
                        className="col-span-3 px-2 py-1.5 rounded bg-zinc-900 border border-zinc-700 text-xs text-zinc-100 font-mono focus:outline-none focus:border-amber-500"
                      />
                      <button
                        onClick={() => removeDraftItem(idx)}
                        className="col-span-1 text-zinc-500 hover:text-rose-400 flex justify-center"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-zinc-800 flex items-center justify-between">
                  <div className="text-sm font-mono text-zinc-300">
                    Receipt Total:{' '}
                    <span className="text-amber-400 font-bold">
                      {formatPHP(
                        receiptDraft.items.reduce(
                          (s, i) => s + (Number(i.qty) || 0) * (Number(i.unitPrice) || 0),
                          0
                        )
                      )}
                    </span>
                  </div>
                  <button
                    onClick={handleSaveReceipt}
                    className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-sm font-semibold transition"
                  >
                    Save Receipt & Update Prices
                  </button>
                </div>
              </div>

              {/* Category Variance Table */}
              <div className="lg:col-span-5 bg-[#1c1c1f] border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-100">
                      Category Variance
                    </h2>
                    <button
                      onClick={handleCopyReport}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs font-medium text-zinc-100 transition"
                    >
                      {copiedReport ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedReport ? 'Copied!' : 'Copy Report'}
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-zinc-800 text-zinc-500 uppercase tracking-wider">
                          <th className="py-2">Category</th>
                          <th className="py-2 text-right">Est.</th>
                          <th className="py-2 text-right">Actual</th>
                          <th className="py-2 text-right">Var.</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/50">
                        {CATEGORIES.map((cat) => {
                          const req = budgetByCategory[cat] || 0;
                          const act = actualByCategory[cat] || 0;
                          const diff = req - act;
                          return (
                            <tr key={cat}>
                              <td className="py-2.5 pr-2 text-zinc-300 truncate max-w-[130px]">{cat}</td>
                              <td className="py-2.5 text-right font-mono text-zinc-400">{formatPHP(req)}</td>
                              <td className="py-2.5 text-right font-mono text-zinc-200">{formatPHP(act)}</td>
                              <td
                                className={`py-2.5 text-right font-mono font-medium ${
                                  diff >= 0 ? 'text-emerald-400' : 'text-rose-400'
                                }`}
                              >
                                {diff >= 0 ? '+' : ''}
                                {formatPHP(diff)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* Saved Receipts List */}
            <div className="bg-[#1c1c1f] border border-zinc-800 rounded-xl p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-100 mb-3">
                Logged Receipts ({receipts.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {receipts.map((rc) => (
                  <div key={rc.id} className="rounded-lg bg-zinc-900/70 border border-zinc-800 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-zinc-100 text-sm flex items-center gap-1.5">
                          <Store className="w-4 h-4 text-amber-400" />
                          {rc.store}
                        </h4>
                        <p className="text-xs text-zinc-400 font-mono mt-0.5">{rc.date}</p>
                      </div>
                      <span className="text-base font-mono font-bold text-amber-400">
                        {formatPHP(rc.total)}
                      </span>
                    </div>
                    <div className="border-t border-zinc-800/80 pt-2 mt-2 space-y-1">
                      {rc.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between text-xs text-zinc-400">
                          <span>
                            {it.name} ({it.qty} {it.unit})
                          </span>
                          <span className="font-mono text-zinc-300">
                            {formatPHP((Number(it.qty) || 0) * (Number(it.unitPrice) || 0))}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 3: SUPPLIER & UNIT PRICE DATABASE
        ========================================== */}
        {activeTab === 'database' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#1c1c1f] border border-zinc-800 rounded-xl p-4">
              <div className="flex flex-col sm:flex-row gap-3 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={dbSearch}
                    onChange={(e) => setDbSearch(e.target.value)}
                    placeholder="Search item or supplier..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <select
                  value={dbCategoryFilter}
                  onChange={(e) => setDbCategoryFilter(e.target.value)}
                  className="px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                >
                  <option value="All">All Categories</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => {
                  setEditingDbItem({
                    itemName: '',
                    category: 'Groceries Market',
                    unit: 'kg',
                    price: 0,
                    store: '',
                    date: new Date().toISOString().split('T')[0]
                  });
                  setDbModalOpen(true);
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-sm font-semibold transition"
              >
                <Plus className="w-4 h-4" />
                Add Price Entry
              </button>
            </div>

            <div className="bg-[#1c1c1f] border border-zinc-800 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-zinc-900/80 border-b border-zinc-800 text-[11px] uppercase tracking-wider text-zinc-400">
                      <th className="py-3 px-4">Item Name</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Store / Supplier</th>
                      <th className="py-3 px-4">Unit</th>
                      <th className="py-3 px-4 text-right">Unit Price (PHP)</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/50 text-sm">
                    {filteredDb.map((entry) => {
                      const key = entry.itemName.trim().toLowerCase();
                      const isBest =
                        bestPriceMap[key] && entry.price <= bestPriceMap[key].bestPrice;
                      return (
                        <tr key={entry.id} className="hover:bg-zinc-800/30 transition">
                          <td className="py-3 px-4 font-medium text-zinc-100">
                            <div className="flex items-center gap-2">
                              {entry.itemName}
                              {isBest && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                  <Award className="w-3 h-3" /> Best Price
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-xs text-zinc-400">{entry.category}</td>
                          <td className="py-3 px-4 text-zinc-300">{entry.store}</td>
                          <td className="py-3 px-4 font-mono text-xs text-zinc-400">{entry.unit}</td>
                          <td className="py-3 px-4 text-right font-mono font-semibold text-amber-300">
                            {formatPHP(entry.price)}
                          </td>
                          <td className="py-3 px-4 font-mono text-xs text-zinc-500">{entry.date}</td>
                          <td className="py-3 px-4 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                onClick={() => {
                                  setEditingDbItem(entry);
                                  setDbModalOpen(true);
                                }}
                                className="text-zinc-400 hover:text-amber-400 transition"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteDbEntry(entry.id)}
                                className="text-zinc-400 hover:text-rose-400 transition"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 4: ORDER HISTORY / RUNS
        ========================================== */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-[#1c1c1f] border border-zinc-800 rounded-xl p-4">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-100">
                  Procurement Run History
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Archive completed runs, compare variances, or duplicate past lists.
                </p>
              </div>
              <button
                onClick={handleStartNewRun}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-sm font-semibold transition"
              >
                <Plus className="w-4 h-4" />
                Start New Run
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {historyRuns.map((run) => {
                const variance = run.budgetRequested - run.actualSpend;
                return (
                  <div
                    key={run.id}
                    className="bg-[#1c1c1f] border border-zinc-800 rounded-xl p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded font-semibold border ${
                            run.status === 'Active'
                              ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                              : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                          }`}
                        >
                          {run.status}
                        </span>
                        <span className="text-xs font-mono text-zinc-500">{run.date}</span>
                      </div>
                      <h3 className="font-semibold text-zinc-100 text-sm mb-3">{run.title}</h3>
                      <div className="space-y-1.5 text-xs">
                        <div className="flex justify-between">
                          <span className="text-zinc-400">Budget Requested</span>
                          <span className="font-mono text-zinc-200">{formatPHP(run.budgetRequested)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-400">Actual Spend</span>
                          <span className="font-mono text-amber-400">{formatPHP(run.actualSpend)}</span>
                        </div>
                        <div className="flex justify-between pt-1.5 border-t border-zinc-800">
                          <span className="text-zinc-400">Variance</span>
                          <span
                            className={`font-mono font-semibold ${
                              variance >= 0 ? 'text-emerald-400' : 'text-rose-400'
                            }`}
                          >
                            {variance >= 0 ? `Leftover ${formatPHP(variance)}` : `Over ${formatPHP(Math.abs(variance))}`}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDuplicateRun(run)}
                      className="mt-4 w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs font-medium text-zinc-100 transition"
                    >
                      <Copy className="w-3.5 h-3.5" /> Duplicate to Active List
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Modal: Add/Edit Supplier Price */}
      {dbModalOpen && editingDbItem && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1c1c1f] border border-zinc-700 rounded-xl w-full max-w-md p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-100">
                {editingDbItem.id ? 'Edit Supplier Price' : 'Add Supplier Price'}
              </h3>
              <button
                onClick={() => setDbModalOpen(false)}
                className="text-zinc-400 hover:text-zinc-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveDbEntry} className="space-y-3">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-1">
                  Item Name
                </label>
                <input
                  type="text"
                  required
                  value={editingDbItem.itemName}
                  onChange={(e) => setEditingDbItem((p) => ({ ...p, itemName: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-1">
                  Category
                </label>
                <select
                  value={editingDbItem.category}
                  onChange={(e) => setEditingDbItem((p) => ({ ...p, category: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-1">
                    Unit Price (PHP)
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={editingDbItem.price}
                    onChange={(e) => setEditingDbItem((p) => ({ ...p, price: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-sm text-zinc-100 font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-1">
                    Unit
                  </label>
                  <input
                    type="text"
                    required
                    value={editingDbItem.unit}
                    onChange={(e) => setEditingDbItem((p) => ({ ...p, unit: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-1">
                  Store / Supplier
                </label>
                <input
                  type="text"
                  required
                  value={editingDbItem.store}
                  onChange={(e) => setEditingDbItem((p) => ({ ...p, store: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDbModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-zinc-800 text-zinc-300 text-sm hover:bg-zinc-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-sm font-semibold"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}