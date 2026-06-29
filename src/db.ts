import fs from 'fs';
import path from 'path';
import { MongoClient, Db } from 'mongodb';

// Helper to generate IDs similar to nanoid
function generateId(length: number): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export interface IFabricOption {
  id: string;
  name: string;
  colorHex: string;
  textureUrl: string;
  isDefault: boolean;
}

export interface IWoodFinish {
  id: string;
  name: string;
  colorHex: string;
  isDefault: boolean;
}

export interface IProduct {
  id: string;
  slug: string;
  name: string;
  collection: string;
  tagline: string;
  description: string;
  startingPrice: number;
  currency: 'GBP' | 'USD' | 'EUR' | 'AED';
  dimensions: {
    widthMin: number;
    widthMax: number;
    widthDefault: number;
    depthCm: number;
    heightCm: number;
  };
  materials: {
    cushioning: string;
    upholstery: string;
    legs: string;
  };
  fabrics: IFabricOption[];
  woodFinishes: IWoodFinish[];
  modelUrl: string;
  images: string[];
  isActive: boolean;
  sortOrder: number;
}

export interface ISelectedFabric {
  id: string;
  name: string;
  colorHex: string;
}

export interface ISelectedWood {
  id: string;
  name: string;
  colorHex: string;
}

export interface IConfiguration {
  id: string;
  configId: string;
  productId: string;
  productSlug: string;
  fabric: ISelectedFabric;
  woodFinish: ISelectedWood;
  widthCm: number;
  customerName?: string;
  customerEmail?: string;
  source: 'web' | 'showroom-qr' | 'architect' | 'shared';
  viewCount: number;
  lastViewedAt?: string;
  expiresAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ICollaborationMessage {
  id: string;
  senderName: string;
  text: string;
  configSnapshot?: {
    fabricId: string;
    fabricName: string;
    fabricColorHex: string;
    woodFinishId: string;
    woodFinishName: string;
    woodFinishColorHex: string;
  };
  sentAt: string;
}

export interface ICollaborationParticipant {
  name: string;
  joinedAt: string;
}

export interface ICollaborationSession {
  id: string;
  shareId: string;
  configurationId: string;
  initiatorName: string;
  participants: ICollaborationParticipant[];
  messages: ICollaborationMessage[];
  status: 'active' | 'closed';
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface IScanEvent {
  ip: string;
  userAgent: string;
  scannedAt: string;
}

export interface IShowroomScan {
  id: string;
  qrToken: string;
  configurationId: string;
  showroomId: string;
  productSlug: string;
  scanCount: number;
  lastScannedAt?: string;
  scans: IScanEvent[];
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface IArchitectConfig {
  fabricId: string;
  fabricName: string;
  fabricColorHex: string;
  woodFinishId: string;
  woodFinishName: string;
  woodFinishColorHex: string;
  widthCm: number;
}

export interface IConfigHistoryEntry {
  config: IArchitectConfig;
  changedAt: string;
  changedBy: 'architect' | 'client';
}

export interface IArchitectSession {
  id: string;
  sessionId: string;
  architectName: string;
  architectEmail?: string;
  clientName: string;
  clientEmail?: string;
  productId: string;
  productSlug: string;
  currentConfig: IArchitectConfig;
  configHistory: IConfigHistoryEntry[];
  notes?: string;
  status: 'active' | 'finalised' | 'ordered';
  finalisedAt?: string;
  orderedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IInquiry {
  id: string;
  configurationId?: string;
  collaborationSessionId?: string;
  architectSessionId?: string;
  name: string;
  email: string;
  phone?: string;
  message?: string;
  productSlug: string;
  configSnapshot: Record<string, any>;
  source: 'product-page' | 'ar-view' | 'collaboration' | 'architect' | 'showroom';
  status: 'new' | 'contacted' | 'quoted' | 'ordered' | 'closed';
  createdAt: string;
  updatedAt: string;
}

export interface IAdminUser {
  email: string;
  passwordPlain: string;
}

export interface IAdminSettings {
  arBgUrl: string;
  cushionCount: number;
  legThickness: number;
  legHeight: number;
  modelScale: number;
}

interface IDatabaseSchema {
  products: IProduct[];
  configurations: IConfiguration[];
  collaborationSessions: ICollaborationSession[];
  showroomScans: IShowroomScan[];
  architectSessions: IArchitectSession[];
  inquiries: IInquiry[];
  adminUser?: IAdminUser;
  adminSettings?: IAdminSettings;
}

const DB_PATH = path.join(process.cwd(), 'db.json');

const DEFAULT_PRODUCTS: IProduct[] = [
  {
    id: 'prod_1',
    slug: 'meridian-sofa',
    name: 'The Meridian',
    collection: 'Meridian Collection',
    tagline: 'Bespoke seating, designed to order.',
    description: "The Meridian is Novelle's signature three-seat sofa — a study in considered proportion and material honesty. Available in five curated fabric options with three solid wood leg finishes.",
    startingPrice: 12400,
    currency: 'GBP',
    dimensions: {
      widthMin: 180,
      widthMax: 320,
      widthDefault: 248,
      depthCm: 102,
      heightCm: 71,
    },
    materials: {
      cushioning: 'Feather-down cushioning',
      upholstery: 'Italian linen upholstery',
      legs: 'Solid American walnut legs',
    },
    fabrics: [
      { id: 'ivory-linen',      name: 'Ivory Linen',      colorHex: '#D9CFC0', textureUrl: '', isDefault: true },
      { id: 'cloud-grey',       name: 'Cloud Grey',       colorHex: '#B4B2AD', textureUrl: '', isDefault: false },
      { id: 'moss-linen',       name: 'Moss Linen',       colorHex: '#4A4F3C', textureUrl: '', isDefault: false },
      { id: 'charcoal-boucle',  name: 'Charcoal Boucle',  colorHex: '#3A3835', textureUrl: '', isDefault: false },
      { id: 'terracotta',       name: 'Terracotta',       colorHex: '#8B5E4A', textureUrl: '', isDefault: false },
    ],
    woodFinishes: [
      { id: 'natural-oak',      name: 'Natural Oak',      colorHex: '#C4A882', isDefault: true },
      { id: 'smoked-oak',       name: 'Smoked Oak',       colorHex: '#8A7563', isDefault: false },
      { id: 'american-walnut',  name: 'American Walnut',  colorHex: '#7A5C3D', isDefault: false },
    ],
    modelUrl: '',
    images: [],
    isActive: true,
    sortOrder: 1,
  },
];

// MongoDB Client Caching Connection Logic
let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;
let lastAttemptTime = 0;
let isConnecting = false;
let mongoDisabled = false;

async function getMongoDb(): Promise<any> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (cachedDb) return cachedDb;

  const now = Date.now();
  // If we recently failed, don't block the request; fallback instantly to avoid hanging the app
  if (mongoDisabled && (now - lastAttemptTime < 60000)) {
    return null;
  }

  if (isConnecting) return null;

  try {
    isConnecting = true;
    lastAttemptTime = now;
    // Set fast connect and server selection timeouts so we don't stall the UI
    const client = new MongoClient(uri, {
      connectTimeoutMS: 2500,
      socketTimeoutMS: 5000,
      serverSelectionTimeoutMS: 2500,
      tlsAllowInvalidCertificates: true,
    });
    await client.connect();
    const db = client.db();
    cachedClient = client;
    cachedDb = db;
    mongoDisabled = false;
    isConnecting = false;
    return db;
  } catch (err: any) {
    console.log('[DB] MongoDB fallback activated: Using local JSON-based storage.');
    mongoDisabled = true;
    isConnecting = false;
    return null;
  }
}

export class LocalDB {
  private static data: IDatabaseSchema | null = null;

  private static load() {
    if (this.data) return;
    try {
      if (fs.existsSync(DB_PATH)) {
        const raw = fs.readFileSync(DB_PATH, 'utf-8');
        this.data = JSON.parse(raw);
        let changed = false;
        if (!this.data!.adminUser) {
          this.data!.adminUser = { email: 'admin@novelle.com', passwordPlain: 'password123' };
          changed = true;
        }
        if (!this.data!.adminSettings) {
          this.data!.adminSettings = {
            arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
            cushionCount: 3,
            legThickness: 0.06,
            legHeight: 0.24,
            modelScale: 1.0,
          };
          changed = true;
        }
        if (changed) {
          this.save();
        }
      } else {
        this.data = {
          products: DEFAULT_PRODUCTS,
          configurations: [],
          collaborationSessions: [],
          showroomScans: [],
          architectSessions: [],
          inquiries: [],
          adminUser: { email: 'admin@novelle.com', passwordPlain: 'password123' },
          adminSettings: {
            arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
            cushionCount: 3,
            legThickness: 0.06,
            legHeight: 0.24,
            modelScale: 1.0,
          }
        };
        this.save();
      }
    } catch (e) {
      console.error('[DB] Failed to load database, initializing empty', e);
      this.data = {
        products: DEFAULT_PRODUCTS,
        configurations: [],
        collaborationSessions: [],
        showroomScans: [],
        architectSessions: [],
        inquiries: [],
        adminUser: { email: 'admin@novelle.com', passwordPlain: 'password123' },
        adminSettings: {
          arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
          cushionCount: 3,
          legThickness: 0.06,
          legHeight: 0.24,
          modelScale: 1.0,
        }
      };
    }
  }

  private static save() {
    if (!this.data) return;
    try {
      fs.writeFileSync(DB_PATH, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (e) {
      console.error('[DB] Failed to save database', e);
    }
  }

  public static async connectDB() {
    const db = await getMongoDb();
    if (db) {
      console.log('[DB] Connected to MongoDB!');
      
      // Seed default product if empty
      const prodCount = await db.collection('products').countDocuments();
      if (prodCount === 0) {
        await db.collection('products').insertMany(DEFAULT_PRODUCTS);
        console.log('[DB] Seeded products collection in MongoDB.');
      }
      
      // Seed default admin user if empty
      const adminCount = await db.collection('admin_user').countDocuments();
      if (adminCount === 0) {
        await db.collection('admin_user').insertOne({ email: 'admin@novelle.com', passwordPlain: 'password123' });
        console.log('[DB] Seeded admin user in MongoDB.');
      }

      // Seed default admin settings if empty
      const settingsCount = await db.collection('admin_settings').countDocuments();
      if (settingsCount === 0) {
        await db.collection('admin_settings').insertOne({
          arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
          cushionCount: 3,
          legThickness: 0.06,
          legHeight: 0.24,
          modelScale: 1.0,
        });
        console.log('[DB] Seeded admin settings in MongoDB.');
      }
    } else {
      this.load();
      console.log('[DB] Connected and verified local persistence at:', DB_PATH);
    }
  }

  // --- Products ---
  public static async getProducts(): Promise<IProduct[]> {
    const db = await getMongoDb();
    if (db) {
      const prods = await db.collection('products').find({ isActive: true }).toArray();
      return prods.map(p => {
        const { _id, ...rest } = p as any;
        return rest as IProduct;
      });
    }
    this.load();
    return this.data?.products.filter(p => p.isActive) || [];
  }

  public static async getProductBySlug(slug: string): Promise<IProduct | null> {
    const db = await getMongoDb();
    if (db) {
      const p = await db.collection('products').findOne({ slug, isActive: true });
      if (!p) return null;
      const { _id, ...rest } = p as any;
      return rest as IProduct;
    }
    this.load();
    return this.data?.products.find(p => p.slug === slug && p.isActive) || null;
  }

  // --- Configurations ---
  public static async createConfiguration(config: Omit<IConfiguration, 'id' | 'configId' | 'viewCount' | 'createdAt' | 'updatedAt'>): Promise<IConfiguration> {
    const configId = generateId(10);
    const newConfig: IConfiguration = {
      ...config,
      id: generateId(12),
      configId,
      viewCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const db = await getMongoDb();
    if (db) {
      await db.collection('configurations').insertOne(newConfig);
      return newConfig;
    }

    this.load();
    this.data?.configurations.push(newConfig);
    this.save();
    return newConfig;
  }

  public static async getConfiguration(configId: string, incrementView = false): Promise<IConfiguration | null> {
    const db = await getMongoDb();
    if (db) {
      const config = await db.collection('configurations').findOne({ configId });
      if (!config) return null;
      
      const parsedConfig = { ...config } as any;
      delete parsedConfig._id;

      if (incrementView) {
        const now = new Date().toISOString();
        await db.collection('configurations').updateOne(
          { configId },
          {
            $inc: { viewCount: 1 },
            $set: { lastViewedAt: now, updatedAt: now }
          }
        );
        parsedConfig.viewCount++;
        parsedConfig.lastViewedAt = now;
        parsedConfig.updatedAt = now;
      }
      return parsedConfig as IConfiguration;
    }

    this.load();
    const config = this.data?.configurations.find(c => c.configId === configId) || null;
    if (config && incrementView) {
      config.viewCount++;
      config.lastViewedAt = new Date().toISOString();
      config.updatedAt = new Date().toISOString();
      this.save();
    }
    return config;
  }

  public static async updateConfiguration(configId: string, updates: Partial<Pick<IConfiguration, 'fabric' | 'woodFinish' | 'widthCm'>>): Promise<IConfiguration | null> {
    const db = await getMongoDb();
    if (db) {
      const config = await db.collection('configurations').findOne({ configId });
      if (!config) return null;

      const setUpdates: any = { updatedAt: new Date().toISOString() };
      if (updates.fabric) setUpdates.fabric = updates.fabric;
      if (updates.woodFinish) setUpdates.woodFinish = updates.woodFinish;
      if (updates.widthCm !== undefined) setUpdates.widthCm = updates.widthCm;

      await db.collection('configurations').updateOne({ configId }, { $set: setUpdates });
      const updated = await db.collection('configurations').findOne({ configId });
      if (!updated) return null;
      const { _id, ...rest } = updated as any;
      return rest as IConfiguration;
    }

    this.load();
    const config = this.data?.configurations.find(c => c.configId === configId);
    if (!config) return null;
    if (updates.fabric) config.fabric = updates.fabric;
    if (updates.woodFinish) config.woodFinish = updates.woodFinish;
    if (updates.widthCm !== undefined) config.widthCm = updates.widthCm;
    config.updatedAt = new Date().toISOString();
    this.save();
    return config;
  }

  // --- Collaboration ---
  public static async createCollaborationSession(configId: string, initiatorName: string): Promise<ICollaborationSession> {
    const db = await getMongoDb();
    if (db) {
      const config = await db.collection('configurations').findOne({ configId });
      if (!config) throw new Error('Configuration not found');

      const shareId = generateId(8);
      const newSession: ICollaborationSession = {
        id: generateId(12),
        shareId,
        configurationId: configId,
        initiatorName,
        participants: [{ name: initiatorName, joinedAt: new Date().toISOString() }],
        messages: [],
        status: 'active',
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      await db.collection('collaboration_sessions').insertOne(newSession);
      return newSession;
    }

    this.load();
    const config = this.data?.configurations.find(c => c.configId === configId);
    if (!config) throw new Error('Configuration not found');

    const shareId = generateId(8);
    const newSession: ICollaborationSession = {
      id: generateId(12),
      shareId,
      configurationId: config.configId,
      initiatorName,
      participants: [{ name: initiatorName, joinedAt: new Date().toISOString() }],
      messages: [],
      status: 'active',
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.data?.collaborationSessions.push(newSession);
    this.save();
    return newSession;
  }

  public static async getCollaborationSession(shareId: string): Promise<ICollaborationSession | null> {
    const db = await getMongoDb();
    if (db) {
      const s = await db.collection('collaboration_sessions').findOne({ shareId, status: 'active' });
      if (!s) return null;
      const { _id, ...rest } = s as any;
      return rest as ICollaborationSession;
    }
    this.load();
    return this.data?.collaborationSessions.find(s => s.shareId === shareId && s.status === 'active') || null;
  }

  public static async addCollaborationMessage(shareId: string, senderName: string, text: string, configSnapshot?: ICollaborationMessage['configSnapshot']): Promise<ICollaborationMessage | null> {
    const db = await getMongoDb();
    if (db) {
      const session = await db.collection('collaboration_sessions').findOne({ shareId, status: 'active' });
      if (!session) return null;

      const participants = [...(session.participants || [])];
      if (!participants.some(p => p.name.toLowerCase() === senderName.toLowerCase())) {
        participants.push({ name: senderName, joinedAt: new Date().toISOString() });
      }

      const newMessage: ICollaborationMessage = {
        id: generateId(12),
        senderName,
        text,
        configSnapshot,
        sentAt: new Date().toISOString(),
      };

      await db.collection('collaboration_sessions').updateOne(
        { shareId },
        {
          $push: { messages: newMessage },
          $set: { participants, updatedAt: new Date().toISOString() }
        }
      );
      return newMessage;
    }

    this.load();
    const session = this.data?.collaborationSessions.find(s => s.shareId === shareId && s.status === 'active');
    if (!session) return null;

    if (!session.participants.some(p => p.name.toLowerCase() === senderName.toLowerCase())) {
      session.participants.push({ name: senderName, joinedAt: new Date().toISOString() });
    }

    const newMessage: ICollaborationMessage = {
      id: generateId(12),
      senderName,
      text,
      configSnapshot,
      sentAt: new Date().toISOString(),
    };
    session.messages.push(newMessage);
    session.updatedAt = new Date().toISOString();
    this.save();
    return newMessage;
  }

  // --- Showroom Scan ---
  public static async createShowroomScan(configId: string, showroomId = 'default'): Promise<IShowroomScan> {
    const db = await getMongoDb();
    if (db) {
      const config = await db.collection('configurations').findOne({ configId });
      if (!config) throw new Error('Configuration not found');

      const qrToken = generateId(12);
      const newScan: IShowroomScan = {
        id: generateId(12),
        qrToken,
        configurationId: configId,
        showroomId,
        productSlug: (config as any).productSlug,
        scanCount: 0,
        scans: [],
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      await db.collection('showroom_scans').insertOne(newScan);
      return newScan;
    }

    this.load();
    const config = this.data?.configurations.find(c => c.configId === configId);
    if (!config) throw new Error('Configuration not found');

    const qrToken = generateId(12);
    const newScan: IShowroomScan = {
      id: generateId(12),
      qrToken,
      configurationId: config.configId,
      showroomId,
      productSlug: config.productSlug,
      scanCount: 0,
      scans: [],
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.data?.showroomScans.push(newScan);
    this.save();
    return newScan;
  }

  public static async getAndLogShowroomScan(qrToken: string, ip: string, userAgent: string): Promise<IShowroomScan | null> {
    const db = await getMongoDb();
    if (db) {
      const scan = await db.collection('showroom_scans').findOne({ qrToken });
      if (!scan) return null;

      const newScanEvent = { ip, userAgent, scannedAt: new Date().toISOString() };
      await db.collection('showroom_scans').updateOne(
        { qrToken },
        {
          $inc: { scanCount: 1 },
          $set: { lastScannedAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
          $push: { scans: newScanEvent }
        }
      );

      const updated = await db.collection('showroom_scans').findOne({ qrToken });
      if (!updated) return null;
      const { _id, ...rest } = updated as any;
      return rest as IShowroomScan;
    }

    this.load();
    const scan = this.data?.showroomScans.find(s => s.qrToken === qrToken);
    if (!scan) return null;

    scan.scanCount++;
    scan.lastScannedAt = new Date().toISOString();
    scan.scans.push({
      ip,
      userAgent,
      scannedAt: new Date().toISOString(),
    });
    scan.updatedAt = new Date().toISOString();
    this.save();
    return scan;
  }

  // --- Architect Session ---
  public static async createArchitectSession(
    architectName: string,
    clientName: string,
    productSlug: string,
    initialConfig: IArchitectConfig,
    emails?: { architectEmail?: string; clientEmail?: string }
  ): Promise<IArchitectSession> {
    const db = await getMongoDb();
    if (db) {
      const product = await db.collection('products').findOne({ slug: productSlug });
      if (!product) throw new Error('Product not found');

      const sessionId = generateId(10);
      const newSession: IArchitectSession = {
        id: generateId(12),
        sessionId,
        architectName,
        architectEmail: emails?.architectEmail,
        clientName,
        clientEmail: emails?.clientEmail,
        productId: (product as any).id,
        productSlug,
        currentConfig: initialConfig,
        configHistory: [{ config: initialConfig, changedAt: new Date().toISOString(), changedBy: 'architect' }],
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      await db.collection('architect_sessions').insertOne(newSession);
      return newSession;
    }

    this.load();
    const product = this.data?.products.find(p => p.slug === productSlug);
    if (!product) throw new Error('Product not found');

    const sessionId = generateId(10);
    const newSession: IArchitectSession = {
      id: generateId(12),
      sessionId,
      architectName,
      architectEmail: emails?.architectEmail,
      clientName,
      clientEmail: emails?.clientEmail,
      productId: product.id,
      productSlug,
      currentConfig: initialConfig,
      configHistory: [{ config: initialConfig, changedAt: new Date().toISOString(), changedBy: 'architect' }],
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.data?.architectSessions.push(newSession);
    this.save();
    return newSession;
  }

  public static async getArchitectSession(sessionId: string): Promise<IArchitectSession | null> {
    const db = await getMongoDb();
    if (db) {
      const s = await db.collection('architect_sessions').findOne({ sessionId });
      if (!s) return null;
      const { _id, ...rest } = s as any;
      return rest as IArchitectSession;
    }
    this.load();
    return this.data?.architectSessions.find(s => s.sessionId === sessionId) || null;
  }

  public static async updateArchitectConfig(sessionId: string, updates: Partial<IArchitectConfig>, changedBy: 'architect' | 'client'): Promise<IArchitectSession | null> {
    const db = await getMongoDb();
    if (db) {
      const session = await db.collection('architect_sessions').findOne({ sessionId, status: 'active' });
      if (!session) return null;

      const newConfig = { ...session.currentConfig, ...updates };
      const newHistoryEntry = { config: newConfig, changedAt: new Date().toISOString(), changedBy };

      await db.collection('architect_sessions').updateOne(
        { sessionId },
        {
          $set: { currentConfig: newConfig, updatedAt: new Date().toISOString() },
          $push: { configHistory: newHistoryEntry }
        }
      );

      const updated = await db.collection('architect_sessions').findOne({ sessionId });
      if (!updated) return null;
      const { _id, ...rest } = updated as any;
      return rest as IArchitectSession;
    }

    this.load();
    const session = this.data?.architectSessions.find(s => s.sessionId === sessionId && s.status === 'active');
    if (!session) return null;

    const newConfig = { ...session.currentConfig, ...updates };
    session.currentConfig = newConfig;
    session.configHistory.push({
      config: newConfig,
      changedAt: new Date().toISOString(),
      changedBy,
    });
    session.updatedAt = new Date().toISOString();
    this.save();
    return session;
  }

  public static async finaliseArchitectSession(sessionId: string): Promise<IArchitectSession | null> {
    const db = await getMongoDb();
    if (db) {
      const session = await db.collection('architect_sessions').findOne({ sessionId, status: 'active' });
      if (!session) return null;

      const now = new Date().toISOString();
      await db.collection('architect_sessions').updateOne(
        { sessionId },
        {
          $set: { status: 'finalised', finalisedAt: now, updatedAt: now }
        }
      );

      const updated = await db.collection('architect_sessions').findOne({ sessionId });
      if (!updated) return null;
      const { _id, ...rest } = updated as any;
      return rest as IArchitectSession;
    }

    this.load();
    const session = this.data?.architectSessions.find(s => s.sessionId === sessionId && s.status === 'active');
    if (!session) return null;

    session.status = 'finalised';
    session.finalisedAt = new Date().toISOString();
    session.updatedAt = new Date().toISOString();
    this.save();
    return session;
  }

  // --- Inquiries ---
  public static async createInquiry(inquiry: Omit<IInquiry, 'id' | 'status' | 'createdAt' | 'updatedAt'>): Promise<IInquiry> {
    const newInquiry: IInquiry = {
      ...inquiry,
      id: generateId(12),
      status: 'new',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const db = await getMongoDb();
    if (db) {
      await db.collection('inquiries').insertOne(newInquiry);
      return newInquiry;
    }

    this.load();
    this.data?.inquiries.push(newInquiry);
    this.save();
    return newInquiry;
  }

  // --- Reset database helper ---
  public static async resetDB() {
    const db = await getMongoDb();
    if (db) {
      await db.collection('products').deleteMany({});
      await db.collection('configurations').deleteMany({});
      await db.collection('collaboration_sessions').deleteMany({});
      await db.collection('showroom_scans').deleteMany({});
      await db.collection('architect_sessions').deleteMany({});
      await db.collection('inquiries').deleteMany({});
      await db.collection('admin_user').deleteMany({});
      await db.collection('admin_settings').deleteMany({});
      await this.connectDB();
      return;
    }

    this.data = {
      products: DEFAULT_PRODUCTS,
      configurations: [],
      collaborationSessions: [],
      showroomScans: [],
      architectSessions: [],
      inquiries: [],
      adminUser: { email: 'admin@novelle.com', passwordPlain: 'password123' },
      adminSettings: {
        arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
        cushionCount: 3,
        legThickness: 0.06,
        legHeight: 0.24,
        modelScale: 1.0,
      }
    };
    this.save();
    console.log('[DB] Database wiped and reset to default seeds');
  }

  // --- Admin Methods ---
  public static async getAdminUser(): Promise<IAdminUser> {
    const db = await getMongoDb();
    if (db) {
      let user = await db.collection('admin_user').findOne({});
      if (!user) {
        const defaultUser = { email: 'admin@novelle.com', passwordPlain: 'password123' };
        await db.collection('admin_user').insertOne(defaultUser);
        return defaultUser;
      }
      const { _id, ...rest } = user as any;
      return rest as IAdminUser;
    }

    this.load();
    if (!this.data?.adminUser) {
      this.data!.adminUser = { email: 'admin@novelle.com', passwordPlain: 'password123' };
      this.save();
    }
    return this.data!.adminUser;
  }

  public static async updateAdminUser(email: string, passwordPlain: string): Promise<IAdminUser> {
    const db = await getMongoDb();
    if (db) {
      await db.collection('admin_user').updateOne({}, { $set: { email, passwordPlain } }, { upsert: true });
      return { email, passwordPlain };
    }

    this.load();
    if (!this.data!.adminUser) {
      this.data!.adminUser = { email, passwordPlain };
    } else {
      this.data!.adminUser.email = email;
      this.data!.adminUser.passwordPlain = passwordPlain;
    }
    this.save();
    return this.data!.adminUser;
  }

  public static async getAdminSettings(): Promise<IAdminSettings> {
    const db = await getMongoDb();
    if (db) {
      let settings = await db.collection('admin_settings').findOne({});
      if (!settings) {
        const defaultSettings = {
          arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
          cushionCount: 3,
          legThickness: 0.06,
          legHeight: 0.24,
          modelScale: 1.0,
        };
        await db.collection('admin_settings').insertOne(defaultSettings);
        return defaultSettings;
      }
      const { _id, ...rest } = settings as any;
      return rest as IAdminSettings;
    }

    this.load();
    if (!this.data?.adminSettings) {
      this.data!.adminSettings = {
        arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
        cushionCount: 3,
        legThickness: 0.06,
        legHeight: 0.24,
        modelScale: 1.0,
      };
      this.save();
    }
    return this.data!.adminSettings;
  }

  public static async updateAdminSettings(settings: Partial<IAdminSettings>): Promise<IAdminSettings> {
    const db = await getMongoDb();
    if (db) {
      const current = await this.getAdminSettings();
      const finalSettings = { ...current, ...settings };
      await db.collection('admin_settings').updateOne({}, { $set: finalSettings }, { upsert: true });
      return finalSettings;
    }

    this.load();
    if (!this.data!.adminSettings) {
      this.data!.adminSettings = {
        arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
        cushionCount: 3,
        legThickness: 0.06,
        legHeight: 0.24,
        modelScale: 1.0,
      };
    }
    Object.assign(this.data!.adminSettings, settings);
    this.save();
    return this.data!.adminSettings;
  }

  public static async updateProduct(slug: string, updates: Partial<IProduct>): Promise<IProduct | null> {
    const db = await getMongoDb();
    if (db) {
      await db.collection('products').updateOne({ slug }, { $set: updates });
      const updated = await db.collection('products').findOne({ slug });
      if (!updated) return null;
      const { _id, ...rest } = updated as any;
      return rest as IProduct;
    }

    this.load();
    const product = this.data?.products.find(p => p.slug === slug);
    if (!product) return null;
    Object.assign(product, updates);
    this.save();
    return product;
  }
}
