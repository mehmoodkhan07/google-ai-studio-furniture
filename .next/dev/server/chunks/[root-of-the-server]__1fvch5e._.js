module.exports = [
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/db.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LocalDB",
    ()=>LocalDB
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongodb__$5b$external$5d$__$28$mongodb$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongodb$29$__ = __turbopack_context__.i("[externals]/mongodb [external] (mongodb, cjs, [project]/node_modules/mongodb)");
;
;
;
// Helper to generate IDs similar to nanoid
function generateId(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for(let i = 0; i < length; i++){
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}
const DB_PATH = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'db.json');
const DEFAULT_PRODUCTS = [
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
            heightCm: 71
        },
        materials: {
            cushioning: 'Feather-down cushioning',
            upholstery: 'Italian linen upholstery',
            legs: 'Solid American walnut legs'
        },
        fabrics: [
            {
                id: 'ivory-linen',
                name: 'Ivory Linen',
                colorHex: '#D9CFC0',
                textureUrl: '',
                isDefault: true
            },
            {
                id: 'cloud-grey',
                name: 'Cloud Grey',
                colorHex: '#B4B2AD',
                textureUrl: '',
                isDefault: false
            },
            {
                id: 'moss-linen',
                name: 'Moss Linen',
                colorHex: '#4A4F3C',
                textureUrl: '',
                isDefault: false
            },
            {
                id: 'charcoal-boucle',
                name: 'Charcoal Boucle',
                colorHex: '#3A3835',
                textureUrl: '',
                isDefault: false
            },
            {
                id: 'terracotta',
                name: 'Terracotta',
                colorHex: '#8B5E4A',
                textureUrl: '',
                isDefault: false
            }
        ],
        woodFinishes: [
            {
                id: 'natural-oak',
                name: 'Natural Oak',
                colorHex: '#C4A882',
                isDefault: true
            },
            {
                id: 'smoked-oak',
                name: 'Smoked Oak',
                colorHex: '#8A7563',
                isDefault: false
            },
            {
                id: 'american-walnut',
                name: 'American Walnut',
                colorHex: '#7A5C3D',
                isDefault: false
            }
        ],
        modelUrl: '',
        images: [],
        isActive: true,
        sortOrder: 1
    }
];
// MongoDB Client Caching Connection Logic
let cachedClient = null;
let cachedDb = null;
let lastAttemptTime = 0;
let isConnecting = false;
let mongoDisabled = false;
async function getMongoDb() {
    const uri = process.env.MONGODB_URI;
    if (!uri) return null;
    if (cachedDb) return cachedDb;
    const now = Date.now();
    // If we recently failed, don't block the request; fallback instantly to avoid hanging the app
    if (mongoDisabled && now - lastAttemptTime < 60000) {
        return null;
    }
    if (isConnecting) return null;
    try {
        isConnecting = true;
        lastAttemptTime = now;
        // Set fast connect and server selection timeouts so we don't stall the UI
        const client = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongodb__$5b$external$5d$__$28$mongodb$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongodb$29$__["MongoClient"](uri, {
            connectTimeoutMS: 2500,
            socketTimeoutMS: 5000,
            serverSelectionTimeoutMS: 2500,
            tlsAllowInvalidCertificates: true
        });
        await client.connect();
        const db = client.db();
        cachedClient = client;
        cachedDb = db;
        mongoDisabled = false;
        isConnecting = false;
        return db;
    } catch (err) {
        console.log('[DB] MongoDB fallback activated: Using local JSON-based storage.');
        mongoDisabled = true;
        isConnecting = false;
        return null;
    }
}
class LocalDB {
    static data = null;
    static load() {
        if (this.data) return;
        try {
            if (__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].existsSync(DB_PATH)) {
                const raw = __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].readFileSync(DB_PATH, 'utf-8');
                this.data = JSON.parse(raw);
                let changed = false;
                if (!this.data.adminUser) {
                    this.data.adminUser = {
                        email: 'admin@novelle.com',
                        passwordPlain: 'password123'
                    };
                    changed = true;
                }
                if (!this.data.adminSettings) {
                    this.data.adminSettings = {
                        arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
                        cushionCount: 3,
                        legThickness: 0.06,
                        legHeight: 0.24,
                        modelScale: 1.0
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
                    adminUser: {
                        email: 'admin@novelle.com',
                        passwordPlain: 'password123'
                    },
                    adminSettings: {
                        arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
                        cushionCount: 3,
                        legThickness: 0.06,
                        legHeight: 0.24,
                        modelScale: 1.0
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
                adminUser: {
                    email: 'admin@novelle.com',
                    passwordPlain: 'password123'
                },
                adminSettings: {
                    arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
                    cushionCount: 3,
                    legThickness: 0.06,
                    legHeight: 0.24,
                    modelScale: 1.0
                }
            };
        }
    }
    static save() {
        if (!this.data) return;
        try {
            __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].writeFileSync(DB_PATH, JSON.stringify(this.data, null, 2), 'utf-8');
        } catch (e) {
            console.error('[DB] Failed to save database', e);
        }
    }
    static async connectDB() {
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
                await db.collection('admin_user').insertOne({
                    email: 'admin@novelle.com',
                    passwordPlain: 'password123'
                });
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
                    modelScale: 1.0
                });
                console.log('[DB] Seeded admin settings in MongoDB.');
            }
        } else {
            this.load();
            console.log('[DB] Connected and verified local persistence at:', DB_PATH);
        }
    }
    // --- Products ---
    static async getProducts() {
        const db = await getMongoDb();
        if (db) {
            const prods = await db.collection('products').find({
                isActive: true
            }).toArray();
            return prods.map((p)=>{
                const { _id, ...rest } = p;
                return rest;
            });
        }
        this.load();
        return this.data?.products.filter((p)=>p.isActive) || [];
    }
    static async getProductBySlug(slug) {
        const db = await getMongoDb();
        if (db) {
            const p = await db.collection('products').findOne({
                slug,
                isActive: true
            });
            if (!p) return null;
            const { _id, ...rest } = p;
            return rest;
        }
        this.load();
        return this.data?.products.find((p)=>p.slug === slug && p.isActive) || null;
    }
    // --- Configurations ---
    static async createConfiguration(config) {
        const configId = generateId(10);
        const newConfig = {
            ...config,
            id: generateId(12),
            configId,
            viewCount: 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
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
    static async getConfiguration(configId, incrementView = false) {
        const db = await getMongoDb();
        if (db) {
            const config = await db.collection('configurations').findOne({
                configId
            });
            if (!config) return null;
            const parsedConfig = {
                ...config
            };
            delete parsedConfig._id;
            if (incrementView) {
                const now = new Date().toISOString();
                await db.collection('configurations').updateOne({
                    configId
                }, {
                    $inc: {
                        viewCount: 1
                    },
                    $set: {
                        lastViewedAt: now,
                        updatedAt: now
                    }
                });
                parsedConfig.viewCount++;
                parsedConfig.lastViewedAt = now;
                parsedConfig.updatedAt = now;
            }
            return parsedConfig;
        }
        this.load();
        const config = this.data?.configurations.find((c)=>c.configId === configId) || null;
        if (config && incrementView) {
            config.viewCount++;
            config.lastViewedAt = new Date().toISOString();
            config.updatedAt = new Date().toISOString();
            this.save();
        }
        return config;
    }
    static async updateConfiguration(configId, updates) {
        const db = await getMongoDb();
        if (db) {
            const config = await db.collection('configurations').findOne({
                configId
            });
            if (!config) return null;
            const setUpdates = {
                updatedAt: new Date().toISOString()
            };
            if (updates.fabric) setUpdates.fabric = updates.fabric;
            if (updates.woodFinish) setUpdates.woodFinish = updates.woodFinish;
            if (updates.widthCm !== undefined) setUpdates.widthCm = updates.widthCm;
            await db.collection('configurations').updateOne({
                configId
            }, {
                $set: setUpdates
            });
            const updated = await db.collection('configurations').findOne({
                configId
            });
            if (!updated) return null;
            const { _id, ...rest } = updated;
            return rest;
        }
        this.load();
        const config = this.data?.configurations.find((c)=>c.configId === configId);
        if (!config) return null;
        if (updates.fabric) config.fabric = updates.fabric;
        if (updates.woodFinish) config.woodFinish = updates.woodFinish;
        if (updates.widthCm !== undefined) config.widthCm = updates.widthCm;
        config.updatedAt = new Date().toISOString();
        this.save();
        return config;
    }
    // --- Collaboration ---
    static async createCollaborationSession(configId, initiatorName) {
        const db = await getMongoDb();
        if (db) {
            const config = await db.collection('configurations').findOne({
                configId
            });
            if (!config) throw new Error('Configuration not found');
            const shareId = generateId(8);
            const newSession = {
                id: generateId(12),
                shareId,
                configurationId: configId,
                initiatorName,
                participants: [
                    {
                        name: initiatorName,
                        joinedAt: new Date().toISOString()
                    }
                ],
                messages: [],
                status: 'active',
                expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            await db.collection('collaboration_sessions').insertOne(newSession);
            return newSession;
        }
        this.load();
        const config = this.data?.configurations.find((c)=>c.configId === configId);
        if (!config) throw new Error('Configuration not found');
        const shareId = generateId(8);
        const newSession = {
            id: generateId(12),
            shareId,
            configurationId: config.configId,
            initiatorName,
            participants: [
                {
                    name: initiatorName,
                    joinedAt: new Date().toISOString()
                }
            ],
            messages: [],
            status: 'active',
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        this.data?.collaborationSessions.push(newSession);
        this.save();
        return newSession;
    }
    static async getCollaborationSession(shareId) {
        const db = await getMongoDb();
        if (db) {
            const s = await db.collection('collaboration_sessions').findOne({
                shareId,
                status: 'active'
            });
            if (!s) return null;
            const { _id, ...rest } = s;
            return rest;
        }
        this.load();
        return this.data?.collaborationSessions.find((s)=>s.shareId === shareId && s.status === 'active') || null;
    }
    static async addCollaborationMessage(shareId, senderName, text, configSnapshot) {
        const db = await getMongoDb();
        if (db) {
            const session = await db.collection('collaboration_sessions').findOne({
                shareId,
                status: 'active'
            });
            if (!session) return null;
            const participants = [
                ...session.participants || []
            ];
            if (!participants.some((p)=>p.name.toLowerCase() === senderName.toLowerCase())) {
                participants.push({
                    name: senderName,
                    joinedAt: new Date().toISOString()
                });
            }
            const newMessage = {
                id: generateId(12),
                senderName,
                text,
                configSnapshot,
                sentAt: new Date().toISOString()
            };
            await db.collection('collaboration_sessions').updateOne({
                shareId
            }, {
                $push: {
                    messages: newMessage
                },
                $set: {
                    participants,
                    updatedAt: new Date().toISOString()
                }
            });
            return newMessage;
        }
        this.load();
        const session = this.data?.collaborationSessions.find((s)=>s.shareId === shareId && s.status === 'active');
        if (!session) return null;
        if (!session.participants.some((p)=>p.name.toLowerCase() === senderName.toLowerCase())) {
            session.participants.push({
                name: senderName,
                joinedAt: new Date().toISOString()
            });
        }
        const newMessage = {
            id: generateId(12),
            senderName,
            text,
            configSnapshot,
            sentAt: new Date().toISOString()
        };
        session.messages.push(newMessage);
        session.updatedAt = new Date().toISOString();
        this.save();
        return newMessage;
    }
    // --- Showroom Scan ---
    static async createShowroomScan(configId, showroomId = 'default') {
        const db = await getMongoDb();
        if (db) {
            const config = await db.collection('configurations').findOne({
                configId
            });
            if (!config) throw new Error('Configuration not found');
            const qrToken = generateId(12);
            const newScan = {
                id: generateId(12),
                qrToken,
                configurationId: configId,
                showroomId,
                productSlug: config.productSlug,
                scanCount: 0,
                scans: [],
                expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            await db.collection('showroom_scans').insertOne(newScan);
            return newScan;
        }
        this.load();
        const config = this.data?.configurations.find((c)=>c.configId === configId);
        if (!config) throw new Error('Configuration not found');
        const qrToken = generateId(12);
        const newScan = {
            id: generateId(12),
            qrToken,
            configurationId: config.configId,
            showroomId,
            productSlug: config.productSlug,
            scanCount: 0,
            scans: [],
            expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        this.data?.showroomScans.push(newScan);
        this.save();
        return newScan;
    }
    static async getAndLogShowroomScan(qrToken, ip, userAgent) {
        const db = await getMongoDb();
        if (db) {
            const scan = await db.collection('showroom_scans').findOne({
                qrToken
            });
            if (!scan) return null;
            const newScanEvent = {
                ip,
                userAgent,
                scannedAt: new Date().toISOString()
            };
            await db.collection('showroom_scans').updateOne({
                qrToken
            }, {
                $inc: {
                    scanCount: 1
                },
                $set: {
                    lastScannedAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                },
                $push: {
                    scans: newScanEvent
                }
            });
            const updated = await db.collection('showroom_scans').findOne({
                qrToken
            });
            if (!updated) return null;
            const { _id, ...rest } = updated;
            return rest;
        }
        this.load();
        const scan = this.data?.showroomScans.find((s)=>s.qrToken === qrToken);
        if (!scan) return null;
        scan.scanCount++;
        scan.lastScannedAt = new Date().toISOString();
        scan.scans.push({
            ip,
            userAgent,
            scannedAt: new Date().toISOString()
        });
        scan.updatedAt = new Date().toISOString();
        this.save();
        return scan;
    }
    // --- Architect Session ---
    static async createArchitectSession(architectName, clientName, productSlug, initialConfig, emails) {
        const db = await getMongoDb();
        if (db) {
            const product = await db.collection('products').findOne({
                slug: productSlug
            });
            if (!product) throw new Error('Product not found');
            const sessionId = generateId(10);
            const newSession = {
                id: generateId(12),
                sessionId,
                architectName,
                architectEmail: emails?.architectEmail,
                clientName,
                clientEmail: emails?.clientEmail,
                productId: product.id,
                productSlug,
                currentConfig: initialConfig,
                configHistory: [
                    {
                        config: initialConfig,
                        changedAt: new Date().toISOString(),
                        changedBy: 'architect'
                    }
                ],
                status: 'active',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            await db.collection('architect_sessions').insertOne(newSession);
            return newSession;
        }
        this.load();
        const product = this.data?.products.find((p)=>p.slug === productSlug);
        if (!product) throw new Error('Product not found');
        const sessionId = generateId(10);
        const newSession = {
            id: generateId(12),
            sessionId,
            architectName,
            architectEmail: emails?.architectEmail,
            clientName,
            clientEmail: emails?.clientEmail,
            productId: product.id,
            productSlug,
            currentConfig: initialConfig,
            configHistory: [
                {
                    config: initialConfig,
                    changedAt: new Date().toISOString(),
                    changedBy: 'architect'
                }
            ],
            status: 'active',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        this.data?.architectSessions.push(newSession);
        this.save();
        return newSession;
    }
    static async getArchitectSession(sessionId) {
        const db = await getMongoDb();
        if (db) {
            const s = await db.collection('architect_sessions').findOne({
                sessionId
            });
            if (!s) return null;
            const { _id, ...rest } = s;
            return rest;
        }
        this.load();
        return this.data?.architectSessions.find((s)=>s.sessionId === sessionId) || null;
    }
    static async updateArchitectConfig(sessionId, updates, changedBy) {
        const db = await getMongoDb();
        if (db) {
            const session = await db.collection('architect_sessions').findOne({
                sessionId,
                status: 'active'
            });
            if (!session) return null;
            const newConfig = {
                ...session.currentConfig,
                ...updates
            };
            const newHistoryEntry = {
                config: newConfig,
                changedAt: new Date().toISOString(),
                changedBy
            };
            await db.collection('architect_sessions').updateOne({
                sessionId
            }, {
                $set: {
                    currentConfig: newConfig,
                    updatedAt: new Date().toISOString()
                },
                $push: {
                    configHistory: newHistoryEntry
                }
            });
            const updated = await db.collection('architect_sessions').findOne({
                sessionId
            });
            if (!updated) return null;
            const { _id, ...rest } = updated;
            return rest;
        }
        this.load();
        const session = this.data?.architectSessions.find((s)=>s.sessionId === sessionId && s.status === 'active');
        if (!session) return null;
        const newConfig = {
            ...session.currentConfig,
            ...updates
        };
        session.currentConfig = newConfig;
        session.configHistory.push({
            config: newConfig,
            changedAt: new Date().toISOString(),
            changedBy
        });
        session.updatedAt = new Date().toISOString();
        this.save();
        return session;
    }
    static async finaliseArchitectSession(sessionId) {
        const db = await getMongoDb();
        if (db) {
            const session = await db.collection('architect_sessions').findOne({
                sessionId,
                status: 'active'
            });
            if (!session) return null;
            const now = new Date().toISOString();
            await db.collection('architect_sessions').updateOne({
                sessionId
            }, {
                $set: {
                    status: 'finalised',
                    finalisedAt: now,
                    updatedAt: now
                }
            });
            const updated = await db.collection('architect_sessions').findOne({
                sessionId
            });
            if (!updated) return null;
            const { _id, ...rest } = updated;
            return rest;
        }
        this.load();
        const session = this.data?.architectSessions.find((s)=>s.sessionId === sessionId && s.status === 'active');
        if (!session) return null;
        session.status = 'finalised';
        session.finalisedAt = new Date().toISOString();
        session.updatedAt = new Date().toISOString();
        this.save();
        return session;
    }
    // --- Inquiries ---
    static async createInquiry(inquiry) {
        const newInquiry = {
            ...inquiry,
            id: generateId(12),
            status: 'new',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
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
    static async resetDB() {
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
            adminUser: {
                email: 'admin@novelle.com',
                passwordPlain: 'password123'
            },
            adminSettings: {
                arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
                cushionCount: 3,
                legThickness: 0.06,
                legHeight: 0.24,
                modelScale: 1.0
            }
        };
        this.save();
        console.log('[DB] Database wiped and reset to default seeds');
    }
    // --- Admin Methods ---
    static async getAdminUser() {
        const db = await getMongoDb();
        if (db) {
            let user = await db.collection('admin_user').findOne({});
            if (!user) {
                const defaultUser = {
                    email: 'admin@novelle.com',
                    passwordPlain: 'password123'
                };
                await db.collection('admin_user').insertOne(defaultUser);
                return defaultUser;
            }
            const { _id, ...rest } = user;
            return rest;
        }
        this.load();
        if (!this.data?.adminUser) {
            this.data.adminUser = {
                email: 'admin@novelle.com',
                passwordPlain: 'password123'
            };
            this.save();
        }
        return this.data.adminUser;
    }
    static async updateAdminUser(email, passwordPlain) {
        const db = await getMongoDb();
        if (db) {
            await db.collection('admin_user').updateOne({}, {
                $set: {
                    email,
                    passwordPlain
                }
            }, {
                upsert: true
            });
            return {
                email,
                passwordPlain
            };
        }
        this.load();
        if (!this.data.adminUser) {
            this.data.adminUser = {
                email,
                passwordPlain
            };
        } else {
            this.data.adminUser.email = email;
            this.data.adminUser.passwordPlain = passwordPlain;
        }
        this.save();
        return this.data.adminUser;
    }
    static async getAdminSettings() {
        const db = await getMongoDb();
        if (db) {
            let settings = await db.collection('admin_settings').findOne({});
            if (!settings) {
                const defaultSettings = {
                    arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
                    cushionCount: 3,
                    legThickness: 0.06,
                    legHeight: 0.24,
                    modelScale: 1.0
                };
                await db.collection('admin_settings').insertOne(defaultSettings);
                return defaultSettings;
            }
            const { _id, ...rest } = settings;
            return rest;
        }
        this.load();
        if (!this.data?.adminSettings) {
            this.data.adminSettings = {
                arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
                cushionCount: 3,
                legThickness: 0.06,
                legHeight: 0.24,
                modelScale: 1.0
            };
            this.save();
        }
        return this.data.adminSettings;
    }
    static async updateAdminSettings(settings) {
        const db = await getMongoDb();
        if (db) {
            const current = await this.getAdminSettings();
            const finalSettings = {
                ...current,
                ...settings
            };
            await db.collection('admin_settings').updateOne({}, {
                $set: finalSettings
            }, {
                upsert: true
            });
            return finalSettings;
        }
        this.load();
        if (!this.data.adminSettings) {
            this.data.adminSettings = {
                arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
                cushionCount: 3,
                legThickness: 0.06,
                legHeight: 0.24,
                modelScale: 1.0
            };
        }
        Object.assign(this.data.adminSettings, settings);
        this.save();
        return this.data.adminSettings;
    }
    static async updateProduct(slug, updates) {
        const db = await getMongoDb();
        if (db) {
            await db.collection('products').updateOne({
                slug
            }, {
                $set: updates
            });
            const updated = await db.collection('products').findOne({
                slug
            });
            if (!updated) return null;
            const { _id, ...rest } = updated;
            return rest;
        }
        this.load();
        const product = this.data?.products.find((p)=>p.slug === slug);
        if (!product) return null;
        Object.assign(product, updates);
        this.save();
        return product;
    }
}
}),
"[project]/pages/api/[[...route]].ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>handler
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$qrcode__$5b$external$5d$__$28$qrcode$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$qrcode$29$__ = __turbopack_context__.i("[externals]/qrcode [external] (qrcode, cjs, [project]/node_modules/qrcode)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db.ts [api] (ecmascript)");
;
;
// Ensure database is initialized
let isDbConnected = false;
async function ensureDb() {
    if (!isDbConnected) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].connectDB();
        isDbConnected = true;
    }
}
async function handler(req, res) {
    // Setup CORS headers
    const origin = req.headers.origin;
    if (origin) {
        res.setHeader('Access-Control-Allow-Origin', origin);
    } else {
        res.setHeader('Access-Control-Allow-Origin', '*');
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, PUT, PATCH, POST, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }
    try {
        await ensureDb();
        // Parse path segments
        const routeSegments = req.query.route || [];
        const method = req.method || 'GET';
        // Helper for segment matching
        const segment = (index)=>routeSegments[index] || '';
        // Route matching logic
        // 1. GET /api/health
        if (segment(0) === 'health' && routeSegments.length === 1 && method === 'GET') {
            return res.status(200).json({
                success: true,
                status: 'ok',
                db: 'connected',
                timestamp: new Date().toISOString()
            });
        }
        // 2. GET /api/products
        if (segment(0) === 'products' && routeSegments.length === 1 && method === 'GET') {
            const products = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].getProducts();
            return res.status(200).json({
                success: true,
                data: products
            });
        }
        // 3. GET /api/products/:slug
        if (segment(0) === 'products' && routeSegments.length === 2 && method === 'GET') {
            const slug = segment(1);
            const product = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].getProductBySlug(slug);
            if (!product) {
                return res.status(404).json({
                    success: false,
                    error: 'Product not found'
                });
            }
            return res.status(200).json({
                success: true,
                data: product
            });
        }
        // 4. POST /api/configurations
        if (segment(0) === 'configurations' && routeSegments.length === 1 && method === 'POST') {
            const { productSlug, fabric, woodFinish, widthCm, customerName, customerEmail, source } = req.body || {};
            if (!productSlug || !fabric || !woodFinish || !widthCm) {
                return res.status(400).json({
                    success: false,
                    error: 'Missing required parameters'
                });
            }
            const product = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].getProductBySlug(productSlug);
            if (!product) {
                return res.status(404).json({
                    success: false,
                    error: 'Product not found'
                });
            }
            const config = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].createConfiguration({
                productId: product.id,
                productSlug,
                fabric,
                woodFinish,
                widthCm,
                customerName,
                customerEmail,
                source: source || 'web'
            });
            return res.status(201).json({
                success: true,
                data: {
                    configId: config.configId,
                    id: config.id
                },
                message: 'Configuration saved'
            });
        }
        // 5. GET /api/configurations/:configId
        if (segment(0) === 'configurations' && routeSegments.length === 2 && method === 'GET') {
            const configId = segment(1);
            const config = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].getConfiguration(configId, true);
            if (!config) {
                return res.status(404).json({
                    success: false,
                    error: 'Configuration not found'
                });
            }
            return res.status(200).json({
                success: true,
                data: config
            });
        }
        // 6. PATCH /api/configurations/:configId
        if (segment(0) === 'configurations' && routeSegments.length === 2 && method === 'PATCH') {
            const configId = segment(1);
            const { fabric, woodFinish, widthCm } = req.body || {};
            const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].updateConfiguration(configId, {
                fabric,
                woodFinish,
                widthCm
            });
            if (!updated) {
                return res.status(404).json({
                    success: false,
                    error: 'Configuration not found'
                });
            }
            return res.status(200).json({
                success: true,
                data: updated
            });
        }
        // 7. POST /api/collaborate
        if (segment(0) === 'collaborate' && routeSegments.length === 1 && method === 'POST') {
            const { configId, initiatorName } = req.body || {};
            if (!configId || !initiatorName) {
                return res.status(400).json({
                    success: false,
                    error: 'configId and initiatorName are required'
                });
            }
            const session = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].createCollaborationSession(configId, initiatorName);
            const host = req.headers.host || 'localhost:3000';
            const protocol = req.headers['x-forwarded-proto'] || 'http';
            const appUrl = process.env.APP_URL || `${protocol}://${host}`;
            return res.status(201).json({
                success: true,
                data: {
                    shareId: session.shareId,
                    shareUrl: `${appUrl}/share/${session.shareId}`
                },
                message: 'Collaboration session created'
            });
        }
        // 8. GET /api/collaborate/:shareId
        if (segment(0) === 'collaborate' && routeSegments.length === 2 && method === 'GET') {
            const shareId = segment(1);
            const session = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].getCollaborationSession(shareId);
            if (!session) {
                return res.status(404).json({
                    success: false,
                    error: 'Session not found or expired'
                });
            }
            // Populate config detail inline for simplicity
            const config = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].getConfiguration(session.configurationId);
            return res.status(200).json({
                success: true,
                data: {
                    ...session,
                    configuration: config
                }
            });
        }
        // 9. POST /api/collaborate/:shareId/message
        if (segment(0) === 'collaborate' && segment(2) === 'message' && routeSegments.length === 3 && method === 'POST') {
            const shareId = segment(1);
            const { senderName, text, configSnapshot } = req.body || {};
            if (!senderName || !text) {
                return res.status(400).json({
                    success: false,
                    error: 'senderName and text are required'
                });
            }
            const message = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].addCollaborationMessage(shareId, senderName, text, configSnapshot);
            if (!message) {
                return res.status(404).json({
                    success: false,
                    error: 'Session not found or closed'
                });
            }
            return res.status(200).json({
                success: true,
                data: {
                    message
                },
                message: 'Message sent'
            });
        }
        // 10. PATCH /api/collaborate/:shareId/config
        if (segment(0) === 'collaborate' && segment(2) === 'config' && routeSegments.length === 3 && method === 'PATCH') {
            const shareId = segment(1);
            const { fabric, woodFinish } = req.body || {};
            const session = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].getCollaborationSession(shareId);
            if (!session) {
                return res.status(404).json({
                    success: false,
                    error: 'Session not found'
                });
            }
            const updatedConfig = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].updateConfiguration(session.configurationId, {
                fabric,
                woodFinish
            });
            return res.status(200).json({
                success: true,
                data: updatedConfig
            });
        }
        // 11. POST /api/qr/generate
        if (segment(0) === 'qr' && segment(1) === 'generate' && routeSegments.length === 2 && method === 'POST') {
            const { configId, showroomId } = req.body || {};
            if (!configId) {
                return res.status(400).json({
                    success: false,
                    error: 'configId is required'
                });
            }
            const scan = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].createShowroomScan(configId, showroomId || 'default');
            const host = req.headers.host || 'localhost:3000';
            const protocol = req.headers['x-forwarded-proto'] || 'http';
            const appUrl = process.env.APP_URL || `${protocol}://${host}`;
            const qrUrl = `${appUrl}/showroom/scan/${scan.qrToken}`;
            // Generate SVG of QR Code
            const qrSvg = await __TURBOPACK__imported__module__$5b$externals$5d2f$qrcode__$5b$external$5d$__$28$qrcode$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$qrcode$29$__["default"].toString(qrUrl, {
                type: 'svg',
                errorCorrectionLevel: 'M',
                margin: 2,
                color: {
                    dark: '#1A1916',
                    light: '#FAF8F4'
                }
            });
            return res.status(201).json({
                success: true,
                data: {
                    qrToken: scan.qrToken,
                    qrUrl,
                    qrSvg
                }
            });
        }
        // 12. GET /api/qr/:token
        if (segment(0) === 'qr' && routeSegments.length === 2 && method === 'GET') {
            const token = segment(1);
            const ip = req.headers['x-forwarded-for']?.split(',')[0] || req.socket.remoteAddress || '127.0.0.1';
            const userAgent = req.headers['user-agent'] || '';
            const scan = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].getAndLogShowroomScan(token, ip, userAgent);
            if (!scan) {
                return res.status(404).json({
                    success: false,
                    error: 'QR code invalid or expired'
                });
            }
            const config = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].getConfiguration(scan.configurationId);
            return res.status(200).json({
                success: true,
                data: {
                    configuration: config,
                    showroomId: scan.showroomId
                }
            });
        }
        // 13. POST /api/architect
        if (segment(0) === 'architect' && routeSegments.length === 1 && method === 'POST') {
            const { architectName, architectEmail, clientName, clientEmail, productSlug, config } = req.body || {};
            if (!architectName || !clientName || !productSlug || !config) {
                return res.status(400).json({
                    success: false,
                    error: 'Missing required session details'
                });
            }
            const session = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].createArchitectSession(architectName, clientName, productSlug, config, {
                architectEmail,
                clientEmail
            });
            const host = req.headers.host || 'localhost:3000';
            const protocol = req.headers['x-forwarded-proto'] || 'http';
            const appUrl = process.env.APP_URL || `${protocol}://${host}`;
            return res.status(201).json({
                success: true,
                data: {
                    sessionId: session.sessionId,
                    sessionUrl: `${appUrl}/architect/${session.sessionId}`
                }
            });
        }
        // 14. GET /api/architect/:sessionId
        if (segment(0) === 'architect' && routeSegments.length === 2 && method === 'GET') {
            const sessionId = segment(1);
            const session = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].getArchitectSession(sessionId);
            if (!session) {
                return res.status(404).json({
                    success: false,
                    error: 'Session not found'
                });
            }
            return res.status(200).json({
                success: true,
                data: session
            });
        }
        // 15. PATCH /api/architect/:sessionId
        if (segment(0) === 'architect' && routeSegments.length === 2 && method === 'PATCH') {
            const sessionId = segment(1);
            const { fabricId, fabricName, fabricColorHex, woodFinishId, woodFinishName, woodFinishColorHex, widthCm, changedBy } = req.body || {};
            const session = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].getArchitectSession(sessionId);
            if (!session) {
                return res.status(404).json({
                    success: false,
                    error: 'Session not found'
                });
            }
            const updates = {};
            if (fabricId) updates.fabricId = fabricId;
            if (fabricName) updates.fabricName = fabricName;
            if (fabricColorHex) updates.fabricColorHex = fabricColorHex;
            if (woodFinishId) updates.woodFinishId = woodFinishId;
            if (woodFinishName) updates.woodFinishName = woodFinishName;
            if (woodFinishColorHex) updates.woodFinishColorHex = woodFinishColorHex;
            if (widthCm !== undefined) updates.widthCm = widthCm;
            const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].updateArchitectConfig(sessionId, updates, changedBy || 'architect');
            if (!updated) {
                return res.status(400).json({
                    success: false,
                    error: 'Failed to update inactive session'
                });
            }
            return res.status(200).json({
                success: true,
                data: {
                    currentConfig: updated.currentConfig
                }
            });
        }
        // 16. POST /api/architect/:sessionId/finalise
        if (segment(0) === 'architect' && segment(2) === 'finalise' && routeSegments.length === 3 && method === 'POST') {
            const sessionId = segment(1);
            const session = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].finaliseArchitectSession(sessionId);
            if (!session) {
                return res.status(404).json({
                    success: false,
                    error: 'Session not found or already finalised'
                });
            }
            return res.status(200).json({
                success: true,
                data: {
                    status: session.status,
                    finalisedAt: session.finalisedAt
                }
            });
        }
        // 17. POST /api/inquiries
        if (segment(0) === 'inquiries' && routeSegments.length === 1 && method === 'POST') {
            const { configId, name, email, phone, message, productSlug, source } = req.body || {};
            if (!name || !email || !productSlug || !source) {
                return res.status(400).json({
                    success: false,
                    error: 'name, email, productSlug and source are required'
                });
            }
            let configSnapshot = {};
            let configurationId;
            if (configId) {
                const config = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].getConfiguration(configId);
                if (config) {
                    configSnapshot = {
                        fabric: config.fabric,
                        woodFinish: config.woodFinish,
                        widthCm: config.widthCm
                    };
                    configurationId = config.id;
                }
            }
            const inquiry = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].createInquiry({
                configurationId,
                name,
                email,
                phone,
                message,
                productSlug,
                configSnapshot,
                source
            });
            return res.status(201).json({
                success: true,
                data: {
                    inquiryId: inquiry.id
                },
                message: 'Inquiry submitted successfully'
            });
        }
        // ─── ADMIN CONSOLE ROUTES ──────────────────────────────────
        // 18. POST /api/admin/login
        if (segment(0) === 'admin' && segment(1) === 'login' && routeSegments.length === 2 && method === 'POST') {
            const { email, password } = req.body || {};
            const admin = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].getAdminUser();
            if (admin.email.toLowerCase() === email.toLowerCase() && admin.passwordPlain === password) {
                return res.status(200).json({
                    success: true,
                    message: 'Login successful'
                });
            }
            return res.status(401).json({
                success: false,
                error: 'Invalid email or password'
            });
        }
        // 19. GET /api/admin/settings
        if (segment(0) === 'admin' && segment(1) === 'settings' && routeSegments.length === 2 && method === 'GET') {
            const settings = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].getAdminSettings();
            return res.status(200).json({
                success: true,
                data: settings
            });
        }
        // 20. POST /api/admin/settings
        if (segment(0) === 'admin' && segment(1) === 'settings' && routeSegments.length === 2 && method === 'POST') {
            const { arBgUrl, cushionCount, legThickness, legHeight, modelScale } = req.body || {};
            const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].updateAdminSettings({
                arBgUrl,
                cushionCount: cushionCount ? Number(cushionCount) : undefined,
                legThickness: legThickness ? Number(legThickness) : undefined,
                legHeight: legHeight ? Number(legHeight) : undefined,
                modelScale: modelScale ? Number(modelScale) : undefined
            });
            return res.status(200).json({
                success: true,
                data: updated,
                message: 'Admin settings updated successfully'
            });
        }
        // 21. POST /api/admin/change-password
        if (segment(0) === 'admin' && segment(1) === 'change-password' && routeSegments.length === 2 && method === 'POST') {
            const { email, newPassword } = req.body || {};
            if (!newPassword) {
                return res.status(400).json({
                    success: false,
                    error: 'New password is required'
                });
            }
            const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].updateAdminUser(email || 'admin@novelle.com', newPassword);
            return res.status(200).json({
                success: true,
                message: 'Password updated successfully',
                data: {
                    email: updated.email
                }
            });
        }
        // 22. POST /api/admin/products/:slug
        if (segment(0) === 'admin' && segment(1) === 'products' && routeSegments.length === 3 && method === 'POST') {
            const slug = segment(2);
            const { name, collection, tagline, startingPrice, description, dimensions, fabrics, woodFinishes, images } = req.body || {};
            const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LocalDB"].updateProduct(slug, {
                name,
                collection,
                tagline,
                startingPrice: startingPrice ? Number(startingPrice) : undefined,
                description,
                dimensions,
                fabrics,
                woodFinishes,
                images
            });
            if (!updated) {
                return res.status(404).json({
                    success: false,
                    error: 'Product not found'
                });
            }
            return res.status(200).json({
                success: true,
                data: updated,
                message: 'Product updated successfully'
            });
        }
        // No matching API endpoint
        return res.status(404).json({
            success: false,
            error: 'API endpoint not found'
        });
    } catch (err) {
        console.error('API Error:', err);
        return res.status(500).json({
            success: false,
            error: err.message || 'Internal server error'
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1fvch5e._.js.map