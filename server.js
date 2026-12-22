import express from 'express';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 3000;
const FARM_NAME = process.env.FARM_NAME?.trim() || 'NeFerme';
const FARM_LOCATION = process.env.FARM_LOCATION?.trim() || 'Prishtinë';
const FARM_PHONE = process.env.FARM_PHONE?.trim() || '';

export const kategorite = ['Fruta', 'Perime', 'Bulmet', 'Mjaltë', 'Shpendë', 'Të tjera'];

const seedProducts = [
  { id: 'molla-kuqe', name: 'Mollë të kuqe', category: 'Fruta', price: 1.8, unit: 'kg', quantity: 35, location: FARM_LOCATION, description: 'Mollë të freskëta, të vjelura këtë javë.', emoji: '🍎', imageUrl: '/images/apples.jpg' },
  { id: 'domate-fshati', name: 'Domate fshati', category: 'Perime', price: 2.2, unit: 'kg', quantity: 24, location: FARM_LOCATION, description: 'Të pjekura në diell dhe plot shije.', emoji: '🍅', imageUrl: '/images/tomatoes.jpg' },
  { id: 'portokaj', name: 'Portokaj', category: 'Fruta', price: 2.5, unit: 'kg', quantity: 40, location: FARM_LOCATION, description: 'Portokaj aromatikë.', emoji: '🍊', imageUrl: '/images/oranges-close.jpg' },
  { id: 'djathë-i-bardhë', name: 'Djathë deleje i bardhë', category: 'Bulmet', price: 7.5, unit: 'kg', quantity: 12, location: FARM_LOCATION, description: 'Përgatitur me qumësht deleje.', emoji: '🧀', imageUrl: '/images/cheese.jpg' },
  { id: 'mjaltë-lulesh', name: 'Mjaltë lulesh', category: 'Mjaltë', price: 9, unit: 'kavanoz', quantity: 18, location: FARM_LOCATION, description: 'Mjaltë lulesh nga ferma.', emoji: '🍯', imageUrl: '/images/honey.jpg' },
  { id: 'speca-te-kuq', name: 'Speca të kuq', category: 'Perime', price: 0, unit: 'kg', quantity: 0, location: FARM_LOCATION, description: 'Speca të freskët.', emoji: '🫑', imageUrl: '/images/pepper-red.jpg' },
  { id: 'speca-te-gjelber', name: 'Speca të gjelbër', category: 'Perime', price: 0, unit: 'kg', quantity: 0, location: FARM_LOCATION, description: 'Speca të gjelbër të freskët.', emoji: '🫑', imageUrl: '/images/pepper-green.jpg' },
  { id: 'speca-te-verdhe', name: 'Speca të verdhë', category: 'Perime', price: 0, unit: 'kg', quantity: 0, location: FARM_LOCATION, description: 'Speca të verdhë të freskët.', emoji: '🫑', imageUrl: '/images/pepper-yellow.jpg' },
  { id: 'fasule-te-thata', name: 'Fasule të thata', category: 'Perime', price: 0, unit: 'kg', quantity: 0, location: FARM_LOCATION, description: 'Fasule të thata.', emoji: '🫘', imageUrl: '/images/beans-dry.jpg' },
  { id: 'brokoli', name: 'Brokoli', category: 'Perime', price: 0, unit: 'copë', quantity: 0, location: FARM_LOCATION, description: 'Brokoli i freskët.', emoji: '🥦', imageUrl: '/images/broccoli.jpg' },
  { id: 'lulelaker', name: 'Lulelakër', category: 'Perime', price: 0, unit: 'copë', quantity: 0, location: FARM_LOCATION, description: 'Lulelakër e freskët.', emoji: '🥬', imageUrl: '/images/cauliflower.jpg' },
  { id: 'qepe', name: 'Qepë', category: 'Perime', price: 0, unit: 'kg', quantity: 0, location: FARM_LOCATION, description: 'Qepë të freskëta.', emoji: '🧅', imageUrl: '/images/onions.jpg' },
  { id: 'patate', name: 'Patate', category: 'Perime', price: 0, unit: 'kg', quantity: 0, location: FARM_LOCATION, description: 'Patate të freskëta.', emoji: '🥔', imageUrl: '/images/potatoes.jpg' },
  { id: 'hudhra', name: 'Hudhra', category: 'Perime', price: 0, unit: 'kg', quantity: 0, location: FARM_LOCATION, description: 'Hudhra të freskëta.', emoji: '🧄', imageUrl: '/images/garlic.jpg' },
  { id: 'domatina', name: 'Domatina', category: 'Perime', price: 0, unit: 'kg', quantity: 0, location: FARM_LOCATION, description: 'Domatina të freskëta.', emoji: '🍅', imageUrl: '/images/cherry-tomatoes.jpg' },
  { id: 'kungulleshka', name: 'Kungulleshkë', category: 'Perime', price: 0, unit: 'kg', quantity: 0, location: FARM_LOCATION, description: 'Kungulleshkë e freskët.', emoji: '🥒', imageUrl: '/images/zucchini.jpg' },
  { id: 'patellxhan-i-zi', name: 'Patëllxhan i zi', category: 'Perime', price: 0, unit: 'kg', quantity: 0, location: FARM_LOCATION, description: 'Patëllxhan i freskët.', emoji: '🍆', imageUrl: '/images/eggplant.jpg' },
  { id: 'laker', name: 'Lakër', category: 'Perime', price: 0, unit: 'kg', quantity: 0, location: FARM_LOCATION, description: 'Lakër e freskët.', emoji: '🥬', imageUrl: '/images/cabbage.jpg' },
  { id: 'presh', name: 'Presh', category: 'Perime', price: 0, unit: 'kg', quantity: 0, location: FARM_LOCATION, description: 'Presh i freskët.', emoji: '🥬', imageUrl: '/images/leeks.jpg' },
  { id: 'spinaq', name: 'Spinaq', category: 'Perime', price: 0, unit: 'kg', quantity: 0, location: FARM_LOCATION, description: 'Spinaq i freskët.', emoji: '🥬', imageUrl: '/images/spinach.jpg' },
  { id: 'sallate-e-gjelbert', name: 'Sallatë e gjelbër', category: 'Perime', price: 0, unit: 'copë', quantity: 0, location: FARM_LOCATION, description: 'Sallatë e gjelbër e freskët.', emoji: '🥬', imageUrl: '/images/lettuce.jpg' },
  { id: 'kungull', name: 'Kungull', category: 'Perime', price: 0, unit: 'kg', quantity: 0, location: FARM_LOCATION, description: 'Kungull i freskët.', emoji: '🎃', imageUrl: '/images/pumpkin.jpg' },
  { id: 'vezë-fshati', name: 'Vezë fshati', category: 'Shpendë', price: 3.2, unit: '12 copë', quantity: 15, location: FARM_LOCATION, description: 'Vezë nga pula të fermës.', emoji: '🥚', imageUrl: '/images/eggs-brown.jpg' },
  { id: 'rrush-i-bardhë', name: 'Rrush i bardhë', category: 'Fruta', price: 2.7, unit: 'kg', quantity: 20, location: FARM_LOCATION, description: 'Rrush i ëmbël.', emoji: '🍇', imageUrl: '/images/grapes.jpg' },
  { id: 'qumësht-i-freskët', name: 'Qumësht lope i freskët', category: 'Bulmet', price: 1.5, unit: 'litër', quantity: 30, location: FARM_LOCATION, description: 'Qumësht lope. Shëno mënyrën e përpunimit dhe ruajtjes para publikimit.', emoji: '🥛', imageUrl: '/images/milk.jpg' },
  { id: 'kos-shtëpie', name: 'Kos shtëpie', category: 'Bulmet', price: 2.2, unit: 'kavanoz', quantity: 20, location: FARM_LOCATION, description: 'Kos i përgatitur me qumësht.', emoji: '🥣', imageUrl: '/images/yogurt.jpg' },
  { id: 'qumësht-dhie', name: 'Qumësht dhie', category: 'Bulmet', price: 2.2, unit: 'litër', quantity: 16, location: FARM_LOCATION, description: 'Qumësht dhie. Shëno mënyrën e përpunimit dhe ruajtjes para publikimit.', emoji: '🥛', imageUrl: '/images/milk.jpg' },
  { id: 'djathë-dhie', name: 'Djathë dhie', category: 'Bulmet', price: 8.5, unit: 'kg', quantity: 10, location: FARM_LOCATION, description: 'Djathë i përgatitur me qumësht dhie.', emoji: '🧀', imageUrl: '/images/cheese.jpg' },
  { id: 'qumësht-dele', name: 'Qumësht deleje', category: 'Bulmet', price: 2.5, unit: 'litër', quantity: 12, location: FARM_LOCATION, description: 'Qumësht deleje. Shëno mënyrën e përpunimit dhe ruajtjes para publikimit.', emoji: '🥛', imageUrl: '/images/milk.jpg' },
  { id: 'vezë-të-kuqe', name: 'Vezë të kuqe fshati', category: 'Shpendë', price: 3.5, unit: '12 copë', quantity: 18, location: FARM_LOCATION, description: 'Vezë me lëvozhgë të kuqe nga pula të fermës.', emoji: '🥚', imageUrl: '/images/eggs-brown.jpg' },
  { id: 'vezë-të-bardha', name: 'Vezë të bardha fshati', category: 'Shpendë', price: 3.2, unit: '12 copë', quantity: 18, location: FARM_LOCATION, description: 'Vezë me lëvozhgë të bardhë nga pula të fermës.', emoji: '🥚', imageUrl: '/images/eggs-white.jpg' },
  { id: 'pulë-fshati', name: 'Pulë fshati', category: 'Shpendë', price: 7, unit: 'copë', quantity: 8, location: FARM_LOCATION, description: 'Pulë e rritur në fermë.', emoji: '🍗', imageUrl: '/images/chickens.jpg' }
].map((product) => ({
  ...product,
  available: product.quantity > 0,
  verified: false,
  catalogPreview: true
}));

const dataFile = path.resolve(process.env.NEFERME_DATA_FILE || path.join(__dirname, 'data', 'store.json'));
const uploadsDirectory = path.join(path.dirname(dataFile), 'uploads');
mkdirSync(path.dirname(dataFile), { recursive: true });

function readStore() {
  try {
    const stored = JSON.parse(readFileSync(dataFile, 'utf8'));
    if (![1, 2].includes(stored.version)
      || !Array.isArray(stored.products)
      || !Array.isArray(stored.orders)) {
      throw new Error('Skedari i të dhënave NeFerme ka format të papritur.');
    }
    return stored;
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw new Error(`Të dhënat e ruajtura nuk mund të lexohen nga ${dataFile}.`, { cause: error });
  }
}

const storedData = readStore();
const storedProducts = storedData?.products ?? [];
export let produktet = storedData
  ? [
      ...storedProducts.map((product) => {
        const seedProduct = seedProducts.find((seed) => seed.id === product.id);
        return {
          ...product,
          imageUrl: product.imageUrl ?? seedProduct?.imageUrl,
          catalogPreview: product.verified !== true,
          location: FARM_LOCATION,
          verified: product.verified === true
        };
      }),
      ...seedProducts.filter((product) => !storedProducts.some((stored) => stored.id === product.id))
    ]
  : seedProducts;

export const porosite = storedData?.orders ?? [];
const adminSessions = new Map();
const failedAdminLogins = new Map();
const adminSessionDuration = 8 * 60 * 60 * 1000;

function saveStore() {
  const temporaryFile = `${dataFile}.${process.pid}.tmp`;
  writeFileSync(temporaryFile, JSON.stringify({
    version: 2,
    products: produktet,
    orders: porosite
  }, null, 2), 'utf8');
  renameSync(temporaryFile, dataFile);
}

app.use(express.json({ limit: '20kb' }));

function normalizeText(value) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('sq-AL');
}

function isNonEmptyString(value, maxLength) {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= maxLength;
}

function requireAdmin(req, res, next) {
  const token = req.get('authorization')?.match(/^Bearer (.+)$/)?.[1];
  const expiresAt = token && adminSessions.get(token);
  if (!expiresAt || expiresAt <= Date.now()) {
    if (token) adminSessions.delete(token);
    return res.status(401).json({ error: 'Hyr në panelin e administratorit për të vazhduar.' });
  }
  return next();
}

app.get('/api/ferma', (req, res) => {
  return res.json({
    name: FARM_NAME,
    location: FARM_LOCATION,
    certifications: [],
    ...(FARM_PHONE ? { phone: FARM_PHONE } : {})
  });
});

app.post('/api/admin/login', (req, res) => {
  const configuredPassword = process.env.ADMIN_PASSWORD;
  if (!configuredPassword || configuredPassword.length < 12) {
    return res.status(503).json({ error: 'Administratori nuk është konfiguruar. Vendos ADMIN_PASSWORD me të paktën 12 karaktere dhe rinis serverin.' });
  }

  const ip = req.ip;
  const attempts = failedAdminLogins.get(ip);
  if (attempts && attempts.blockedUntil > Date.now()) {
    return res.status(429).json({ error: 'Shumë prova hyrjeje. Provo përsëri pas 15 minutash.' });
  }

  const { username, password } = req.body ?? {};
  const supplied = createHash('sha256').update(typeof password === 'string' ? password : '').digest();
  const expected = createHash('sha256').update(configuredPassword).digest();
  if (username !== 'admin' || !timingSafeEqual(supplied, expected)) {
    const count = attempts?.blockedUntil > Date.now() ? attempts.count : 0;
    const nextCount = count + 1;
    failedAdminLogins.set(ip, {
      count: nextCount,
      blockedUntil: nextCount >= 5 ? Date.now() + 15 * 60 * 1000 : 0
    });
    return res.status(401).json({ error: 'Emri i përdoruesit ose fjalëkalimi nuk është i saktë.' });
  }

  failedAdminLogins.delete(ip);
  const token = randomUUID();
  adminSessions.set(token, Date.now() + adminSessionDuration);
  return res.json({ token, username: 'admin', expiresIn: adminSessionDuration });
});

app.post('/api/admin/logout', requireAdmin, (req, res) => {
  const token = req.get('authorization').slice('Bearer '.length);
  adminSessions.delete(token);
  return res.json({ message: 'Dole nga paneli i administratorit.' });
});

app.post('/api/admin/uploads', requireAdmin, express.raw({
  type: ['image/jpeg', 'image/png', 'image/webp'],
  limit: '5mb'
}), (req, res) => {
  const image = req.body;
  const imageTypes = {
    'image/jpeg': { extension: 'jpg', matches: (buffer) => buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff },
    'image/png': { extension: 'png', matches: (buffer) => buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) },
    'image/webp': { extension: 'webp', matches: (buffer) => buffer.length >= 12 && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP' }
  };
  const imageType = imageTypes[req.get('content-type')?.split(';')[0]];
  if (!Buffer.isBuffer(image) || image.length === 0 || !imageType?.matches(image)) {
    return res.status(400).json({ error: 'Ngarko një foto të vlefshme JPG, PNG ose WebP.' });
  }

  const filename = `${randomUUID()}.${imageType.extension}`;
  try {
    mkdirSync(uploadsDirectory, { recursive: true });
    writeFileSync(path.join(uploadsDirectory, filename), image, { flag: 'wx' });
  } catch (error) {
    console.error('Fotoja e produktit nuk mund të ruhej:', error);
    return res.status(500).json({ error: 'Fotoja nuk u ruajt. Kontrollo hapësirën dhe lejet e diskut.' });
  }
  return res.status(201).json({ imageUrl: `/uploads/${filename}` });
});

app.get('/api/produktet', (req, res) => {
  const { q = '', category = '', location = '' } = req.query;
  if ([q, category, location].some((value) => typeof value !== 'string')) {
    return res.status(400).json({ error: 'Filtrat e kërkimit nuk janë të vlefshëm.' });
  }
  if (q.length > 100 || location.length > 100) {
    return res.status(400).json({ error: 'Kërkimi ose vendndodhja janë shumë të gjata.' });
  }
  if (category && !kategorite.includes(category)) {
    return res.status(400).json({ error: 'Kategoria e zgjedhur nuk ekziston.' });
  }

  const term = normalizeText(q.trim());
  const place = normalizeText(location.trim());
  const results = produktet.filter((product) => {
    const isOrderable = product.verified && product.available && product.quantity >= 1;
    const isCatalogPreview = product.catalogPreview && !product.verified;
    const isActiveOutOfStock = product.verified && product.available && product.quantity < 1;
    if (!isOrderable && !isCatalogPreview && !isActiveOutOfStock) return false;
    const matchesTerm = !term || normalizeText(`${product.name} ${product.description} ${product.category}`).includes(term);
    const matchesCategory = !category || product.category === category;
    const matchesLocation = !place || normalizeText(product.location).includes(place);
    return matchesTerm && matchesCategory && matchesLocation;
  }).map((product) => {
    if (product.verified) {
      const { catalogPreview, ...verifiedProduct } = product;
      return {
        ...verifiedProduct,
        available: product.available && product.quantity > 0
      };
    }
    if (!product.catalogPreview) return product;
    const { verified, ...preview } = product;
    return {
      ...preview,
      price: Number.isFinite(product.price) && product.price > 0 ? product.price : null,
      quantity: 0,
      available: false
    };
  });
  return res.json(results);
});

app.get('/api/admin/produktet', requireAdmin, (req, res) => {
  return res.json(produktet);
});

app.patch('/api/admin/produktet/:id', requireAdmin, (req, res) => {
  const product = produktet.find((entry) => entry.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Produkti nuk u gjet.' });
  }

  const body = req.body ?? {};
  const { quantity, available, verified, price, imageUrl } = body;
  const uploadedImage = typeof imageUrl === 'string'
    ? imageUrl.match(/^\/uploads\/([a-f0-9-]{36}\.(?:jpg|png|webp))$/)
    : null;
  if (Object.hasOwn(body, 'quantity')
    && (!Number.isInteger(quantity) || quantity < 0 || quantity > 10000)) {
    return res.status(400).json({ error: 'Stoku duhet të jetë numër i plotë nga 0 deri në 10 000.' });
  }
  if (Object.hasOwn(body, 'available') && typeof available !== 'boolean') {
    return res.status(400).json({ error: 'Gjendja e disponueshmërisë nuk është e vlefshme.' });
  }
  if (Object.hasOwn(body, 'verified') && typeof verified !== 'boolean') {
    return res.status(400).json({ error: 'Gjendja e verifikimit nuk është e vlefshme.' });
  }
  if (Object.hasOwn(body, 'price')
    && (typeof price !== 'number' || !Number.isFinite(price) || price < 0.01 || price > 100000)) {
    return res.status(400).json({ error: 'Çmimi duhet të jetë së paku 0,01 € dhe jo më shumë se 100 000 €.' });
  }
  if (Object.hasOwn(body, 'imageUrl')
    && imageUrl !== null
    && (!uploadedImage || !existsSync(path.join(uploadsDirectory, uploadedImage[1])))) {
    return res.status(400).json({ error: 'Fotoja e produktit nuk është e vlefshme.' });
  }
  if (!Object.hasOwn(body, 'quantity')
    && !Object.hasOwn(body, 'available')
    && !Object.hasOwn(body, 'verified')
    && !Object.hasOwn(body, 'price')
    && !Object.hasOwn(body, 'imageUrl')) {
    return res.status(400).json({ error: 'Ndrysho foton, çmimin, stokun, disponueshmërinë ose verifikimin e produktit.' });
  }

  const nextPrice = Object.hasOwn(body, 'price') ? price : product.price;
  const nextQuantity = Object.hasOwn(body, 'quantity') ? quantity : product.quantity;
  const nextAvailable = Object.hasOwn(body, 'available') ? available : product.available;
  const autoVerify = available === true && nextPrice >= 0.01 && nextQuantity >= 1;
  if (verified === true && !product.verified
    && (nextPrice < 0.01 || nextQuantity < 1 || !nextAvailable)) {
    return res.status(400).json({ error: 'Për ta verifikuar dhe publikuar, cakto çmimin, stokun dhe disponueshmërinë reale.' });
  }

  const previous = {
    price: product.price,
    quantity: product.quantity,
    available: product.available,
    verified: product.verified,
    imageUrl: product.imageUrl,
    catalogPreview: product.catalogPreview
  };
  if (Object.hasOwn(body, 'price')) product.price = Math.round(price * 100) / 100;
  if (Object.hasOwn(body, 'quantity')) product.quantity = quantity;
  if (Object.hasOwn(body, 'available')) product.available = available;
  if (Object.hasOwn(body, 'imageUrl')) product.imageUrl = imageUrl;
  if (Object.hasOwn(body, 'verified') || autoVerify) {
    product.verified = verified === true || autoVerify;
    product.catalogPreview = !product.verified;
  }
  try {
    saveStore();
  } catch (error) {
    Object.assign(product, previous);
    console.error('Stoku nuk mund të ruhej në databazën lokale:', error);
    return res.status(500).json({ error: 'Ndryshimi i stokut nuk u ruajt. Kontrollo hapësirën dhe lejet e diskut.' });
  }
  return res.json({ message: 'Stoku u përditësua.', product });
});

app.get('/api/admin/porosite', requireAdmin, (req, res) => {
  return res.json([...porosite].reverse());
});

app.patch('/api/admin/porosite/:id', requireAdmin, (req, res) => {
  const order = porosite.find((entry) => entry.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Porosia nuk u gjet.' });
  }
  const { status } = req.body ?? {};
  const nextStatus = status === 'confirmed' || status === 'completed' || status === 'cancelled';
  const allowedTransition = (order.status === 'pending' && (status === 'confirmed' || status === 'cancelled'))
    || (order.status === 'confirmed' && (status === 'completed' || status === 'cancelled'));
  if (!nextStatus || !allowedTransition) {
    return res.status(400).json({ error: 'Ky ndryshim i statusit të porosisë nuk lejohet.' });
  }
  if (status === 'cancelled') {
    const stockOverflow = order.items.some((item) => {
      const product = produktet.find((entry) => entry.id === item.productId);
      return product && product.quantity + item.quantity > 10000;
    });
    if (stockOverflow) {
      return res.status(409).json({ error: 'Stoku i një produkti tejkalon kufirin. Ul stokun para anulimit të porosisë.' });
    }
    for (const item of order.items) {
      const product = produktet.find((entry) => entry.id === item.productId);
      if (product) product.quantity += item.quantity;
    }
  }
  const previousStatus = order.status;
  order.status = status;
  try {
    saveStore();
  } catch (error) {
    if (status === 'cancelled') {
      for (const item of order.items) {
        const product = produktet.find((entry) => entry.id === item.productId);
        if (product) product.quantity -= item.quantity;
      }
    }
    order.status = previousStatus;
    console.error('Ndryshimi i porosisë nuk mund të ruhej në databazën lokale:', error);
    return res.status(500).json({ error: 'Ndryshimi i porosisë nuk u ruajt. Provo përsëri.' });
  }
  return res.json({ message: 'Statusi i porosisë u përditësua.', order });
});

app.post('/api/admin/produktet', requireAdmin, (req, res) => {
  const { name, category, price, unit, quantity, description, verified, emoji = '🌱', imageUrl = null } = req.body ?? {};
  const uploadedImage = typeof imageUrl === 'string'
    ? imageUrl.match(/^\/uploads\/([a-f0-9-]{36}\.(?:jpg|png|webp))$/)
    : null;
  if (!isNonEmptyString(name, 80)
    || !kategorite.includes(category)
    || typeof price !== 'number' || !Number.isFinite(price) || price <= 0 || price > 100000
    || !isNonEmptyString(unit, 20)
    || !Number.isInteger(quantity) || quantity <= 0 || quantity > 10000
    || !isNonEmptyString(description, 500)
    || verified !== true
    || typeof emoji !== 'string' || emoji.length > 8
    || (imageUrl !== null && (!uploadedImage || !existsSync(path.join(uploadsDirectory, uploadedImage[1]))))) {
    return res.status(400).json({ error: 'Të dhënat e produktit nuk janë të vlefshme.' });
  }

  const product = {
    id: randomUUID(),
    name: name.trim(),
    category,
    price: Math.round(price * 100) / 100,
    unit: unit.trim(),
    quantity,
    location: FARM_LOCATION,
    description: description.trim(),
    emoji: emoji || '🌱',
    imageUrl,
    available: true,
    verified: true
  };
  produktet.push(product);
  try {
    saveStore();
  } catch (error) {
    produktet.pop();
    console.error('Produkti nuk mund të ruhej në databazën lokale:', error);
    return res.status(500).json({ error: 'Produkti nuk u ruajt. Kontrollo hapësirën dhe lejet e diskut.' });
  }
  return res.status(201).json({ message: 'Produkti u publikua me sukses.', product });
});

app.post('/api/porosite', (req, res) => {
  const { customer, items, deliveryMethod, paymentMethod, note = '' } = req.body ?? {};
  if (!customer || !isNonEmptyString(customer.name, 80)
    || !isNonEmptyString(customer.phone, 30) || customer.phone.trim().length < 5
    || !Array.isArray(items) || items.length === 0 || items.length > 50
    || !['delivery', 'pickup'].includes(deliveryMethod)
    || !['cash', 'bank_transfer'].includes(paymentMethod)
    || typeof note !== 'string' || note.length > 300
    || (deliveryMethod === 'delivery' && !isNonEmptyString(customer.address, 120))) {
    return res.status(400).json({ error: 'Të dhënat e klientit ose shportës nuk janë të vlefshme.' });
  }

  const quantities = new Map();
  for (const item of items) {
    if (!item || typeof item.productId !== 'string'
      || !Number.isInteger(item.quantity) || item.quantity <= 0) {
      return res.status(400).json({ error: 'Një artikull në shportë nuk është i vlefshëm.' });
    }
    quantities.set(item.productId, (quantities.get(item.productId) ?? 0) + item.quantity);
  }

  const orderItems = [];
  for (const [productId, quantity] of quantities) {
    const product = produktet.find((entry) => entry.id === productId);
    if (!product || !product.verified || !product.available) {
      return res.status(400).json({ error: 'Një produkt në shportë nuk u gjet.' });
    }
    if (quantity > product.quantity) {
      return res.status(409).json({ error: `Sasia për "${product.name}" nuk është më në dispozicion.` });
    }
    orderItems.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      unit: product.unit,
      quantity,
      subtotal: Math.round(product.price * quantity * 100) / 100
    });
  }

  const total = Math.round(orderItems.reduce((sum, item) => sum + item.subtotal, 0) * 100) / 100;
  const order = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    customer: {
      name: customer.name.trim(),
      phone: customer.phone.trim(),
      address: deliveryMethod === 'delivery' ? customer.address.trim() : '',
      note: note.trim()
    },
    deliveryMethod,
    paymentMethod,
    items: orderItems,
    total,
    status: 'pending'
  };

  for (const item of orderItems) {
    const product = produktet.find((entry) => entry.id === item.productId);
    product.quantity -= item.quantity;
  }
  porosite.push(order);
  try {
    saveStore();
  } catch (error) {
    porosite.pop();
    for (const item of orderItems) {
      const product = produktet.find((entry) => entry.id === item.productId);
      product.quantity += item.quantity;
    }
    console.error('Porosia nuk mund të ruhej në databazën lokale:', error);
    return res.status(500).json({ error: 'Porosia nuk u ruajt. Provo përsëri pas pak.' });
  }
  return res.status(201).json({ message: 'Porosia u regjistrua me sukses.', order });
});

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Adresa API nuk u gjet.' });
});

app.use('/uploads', express.static(uploadsDirectory));
app.use(express.static(path.join(__dirname, 'public')));

app.use((error, req, res, next) => {
  if (!req.path.startsWith('/api')) {
    return next(error);
  }
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Përmbajtja JSON nuk është e vlefshme.' });
  }
  if (error.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Kërkesa është shumë e madhe.' });
  }
  console.error('Gabim gjatë përpunimit të kërkesës API:', error);
  return res.status(500).json({ error: 'Ndodhi një gabim në server.' });
});

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  app.listen(PORT, () => {
    console.log(`NeFerme është aktiv në http://localhost:${PORT}`);
  });
}

export default app;
