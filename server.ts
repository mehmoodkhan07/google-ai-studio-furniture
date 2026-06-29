import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import QRCode from 'qrcode';
import { LocalDB } from './src/db.js'; // Use .js extension or direct file matching in Node

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON with increased limit for custom image uploads (Base64)
  app.use(express.json({ limit: '12mb' }));
  app.use(express.urlencoded({ limit: '12mb', extended: true }));

  // Enable CORS for external frontend applications (like Cloudflare Pages)
  app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (origin) {
      res.setHeader('Access-Control-Allow-Origin', origin);
    } else {
      res.setHeader('Access-Control-Allow-Origin', '*');
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, PUT, PATCH, POST, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    
    // Handle preflight OPTIONS request
    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
      return;
    }
    next();
  });

  // Connect to database on boot
  await LocalDB.connectDB();

  // ─── API Routes ──────────────────────────────────────────

  // GET /api/health
  app.get('/api/health', async (req, res) => {
    try {
      res.json({
        success: true,
        status: 'ok',
        db: 'connected',
        timestamp: new Date().toISOString(),
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: 'Database health check failed' });
    }
  });

  // GET /api/products
  app.get('/api/products', async (req, res) => {
    try {
      const products = await LocalDB.getProducts();
      res.json({ success: true, data: products });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // GET /api/products/:slug
  app.get('/api/products/:slug', async (req, res) => {
    try {
      const { slug } = req.params;
      const product = await LocalDB.getProductBySlug(slug);
      if (!product) {
        return res.status(404).json({ success: false, error: 'Product not found' });
      }
      res.json({ success: true, data: product });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // POST /api/configurations
  app.post('/api/configurations', async (req, res) => {
    try {
      const { productSlug, fabric, woodFinish, widthCm, customerName, customerEmail, source } = req.body;

      if (!productSlug || !fabric || !woodFinish || !widthCm) {
        return res.status(400).json({ success: false, error: 'Missing required parameters' });
      }

      const product = await LocalDB.getProductBySlug(productSlug);
      if (!product) {
        return res.status(404).json({ success: false, error: 'Product not found' });
      }

      const config = await LocalDB.createConfiguration({
        productId: product.id,
        productSlug,
        fabric,
        woodFinish,
        widthCm,
        customerName,
        customerEmail,
        source: source || 'web',
      });

      res.status(201).json({
        success: true,
        data: {
          configId: config.configId,
          id: config.id,
        },
        message: 'Configuration saved',
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // GET /api/configurations/:configId
  app.get('/api/configurations/:configId', async (req, res) => {
    try {
      const { configId } = req.params;
      const config = await LocalDB.getConfiguration(configId, true);
      if (!config) {
        return res.status(404).json({ success: false, error: 'Configuration not found' });
      }
      res.json({ success: true, data: config });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // PATCH /api/configurations/:configId
  app.patch('/api/configurations/:configId', async (req, res) => {
    try {
      const { configId } = req.params;
      const { fabric, woodFinish, widthCm } = req.body;

      const updated = await LocalDB.updateConfiguration(configId, { fabric, woodFinish, widthCm });
      if (!updated) {
        return res.status(404).json({ success: false, error: 'Configuration not found' });
      }
      res.json({ success: true, data: updated });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // POST /api/collaborate
  app.post('/api/collaborate', async (req, res) => {
    try {
      const { configId, initiatorName } = req.body;
      if (!configId || !initiatorName) {
        return res.status(400).json({ success: false, error: 'configId and initiatorName are required' });
      }

      const session = await LocalDB.createCollaborationSession(configId, initiatorName);
      const appUrl = process.env.APP_URL || `http://localhost:${PORT}`;
      res.status(201).json({
        success: true,
        data: {
          shareId: session.shareId,
          shareUrl: `${appUrl}/share/${session.shareId}`,
        },
        message: 'Collaboration session created',
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // GET /api/collaborate/:shareId
  app.get('/api/collaborate/:shareId', async (req, res) => {
    try {
      const { shareId } = req.params;
      const session = await LocalDB.getCollaborationSession(shareId);
      if (!session) {
        return res.status(404).json({ success: false, error: 'Session not found or expired' });
      }

      // Populate config detail inline for simplicity
      const config = await LocalDB.getConfiguration(session.configurationId);

      res.json({
        success: true,
        data: {
          ...session,
          configuration: config,
        },
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // POST /api/collaborate/:shareId/message
  app.post('/api/collaborate/:shareId/message', async (req, res) => {
    try {
      const { shareId } = req.params;
      const { senderName, text, configSnapshot } = req.body;

      if (!senderName || !text) {
        return res.status(400).json({ success: false, error: 'senderName and text are required' });
      }

      const message = await LocalDB.addCollaborationMessage(shareId, senderName, text, configSnapshot);
      if (!message) {
        return res.status(404).json({ success: false, error: 'Session not found or closed' });
      }

      res.json({ success: true, data: { message }, message: 'Message sent' });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // PATCH /api/collaborate/:shareId/config
  app.patch('/api/collaborate/:shareId/config', async (req, res) => {
    try {
      const { shareId } = req.params;
      const { fabric, woodFinish } = req.body;

      const session = await LocalDB.getCollaborationSession(shareId);
      if (!session) {
        return res.status(404).json({ success: false, error: 'Session not found' });
      }

      const updatedConfig = await LocalDB.updateConfiguration(session.configurationId, { fabric, woodFinish });
      res.json({ success: true, data: updatedConfig });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // POST /api/qr/generate
  app.post('/api/qr/generate', async (req, res) => {
    try {
      const { configId, showroomId } = req.body;
      if (!configId) {
        return res.status(400).json({ success: false, error: 'configId is required' });
      }

      const scan = await LocalDB.createShowroomScan(configId, showroomId || 'default');
      const appUrl = process.env.APP_URL || `http://localhost:${PORT}`;
      const qrUrl = `${appUrl}/showroom/scan/${scan.qrToken}`;

      // Generate SVG of QR Code
      const qrSvg = await QRCode.toString(qrUrl, {
        type: 'svg',
        errorCorrectionLevel: 'M',
        margin: 2,
        color: { dark: '#1A1916', light: '#FAF8F4' },
      });

      res.status(201).json({
        success: true,
        data: {
          qrToken: scan.qrToken,
          qrUrl,
          qrSvg,
        },
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // GET /api/qr/:token
  app.get('/api/qr/:token', async (req, res) => {
    try {
      const { token } = req.params;
      const ip = req.headers['x-forwarded-for']?.toString().split(',')[0] || req.socket.remoteAddress || '127.0.0.1';
      const userAgent = req.headers['user-agent'] || '';

      const scan = await LocalDB.getAndLogShowroomScan(token, ip, userAgent);
      if (!scan) {
        return res.status(404).json({ success: false, error: 'QR code invalid or expired' });
      }

      const config = await LocalDB.getConfiguration(scan.configurationId);
      res.json({
        success: true,
        data: {
          configuration: config,
          showroomId: scan.showroomId,
        },
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // POST /api/architect
  app.post('/api/architect', async (req, res) => {
    try {
      const { architectName, architectEmail, clientName, clientEmail, productSlug, config } = req.body;
      if (!architectName || !clientName || !productSlug || !config) {
        return res.status(400).json({ success: false, error: 'Missing required session details' });
      }

      const session = await LocalDB.createArchitectSession(
        architectName,
        clientName,
        productSlug,
        config,
        { architectEmail, clientEmail }
      );

      const appUrl = process.env.APP_URL || `http://localhost:${PORT}`;
      res.status(201).json({
        success: true,
        data: {
          sessionId: session.sessionId,
          sessionUrl: `${appUrl}/architect/${session.sessionId}`,
        },
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // GET /api/architect/:sessionId
  app.get('/api/architect/:sessionId', async (req, res) => {
    try {
      const { sessionId } = req.params;
      const session = await LocalDB.getArchitectSession(sessionId);
      if (!session) {
        return res.status(404).json({ success: false, error: 'Session not found' });
      }
      res.json({ success: true, data: session });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // PATCH /api/architect/:sessionId
  app.patch('/api/architect/:sessionId', async (req, res) => {
    try {
      const { sessionId } = req.params;
      const { fabricId, fabricName, fabricColorHex, woodFinishId, woodFinishName, woodFinishColorHex, widthCm, changedBy } = req.body;

      const session = await LocalDB.getArchitectSession(sessionId);
      if (!session) {
        return res.status(404).json({ success: false, error: 'Session not found' });
      }

      const updates: any = {};
      if (fabricId) updates.fabricId = fabricId;
      if (fabricName) updates.fabricName = fabricName;
      if (fabricColorHex) updates.fabricColorHex = fabricColorHex;
      if (woodFinishId) updates.woodFinishId = woodFinishId;
      if (woodFinishName) updates.woodFinishName = woodFinishName;
      if (woodFinishColorHex) updates.woodFinishColorHex = woodFinishColorHex;
      if (widthCm !== undefined) updates.widthCm = widthCm;

      const updated = await LocalDB.updateArchitectConfig(sessionId, updates, changedBy || 'architect');
      if (!updated) {
        return res.status(400).json({ success: false, error: 'Failed to update inactive session' });
      }

      res.json({ success: true, data: { currentConfig: updated.currentConfig } });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // POST /api/architect/:sessionId/finalise
  app.post('/api/architect/:sessionId/finalise', async (req, res) => {
    try {
      const { sessionId } = req.params;
      const session = await LocalDB.finaliseArchitectSession(sessionId);
      if (!session) {
        return res.status(404).json({ success: false, error: 'Session not found or already finalised' });
      }
      res.json({ success: true, data: { status: session.status, finalisedAt: session.finalisedAt } });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // POST /api/inquiries
  app.post('/api/inquiries', async (req, res) => {
    try {
      const { configId, name, email, phone, message, productSlug, source } = req.body;
      if (!name || !email || !productSlug || !source) {
        return res.status(400).json({ success: false, error: 'name, email, productSlug and source are required' });
      }

      let configSnapshot: Record<string, any> = {};
      let configurationId: string | undefined;

      if (configId) {
        const config = await LocalDB.getConfiguration(configId);
        if (config) {
          configSnapshot = {
            fabric: config.fabric,
            woodFinish: config.woodFinish,
            widthCm: config.widthCm,
          };
          configurationId = config.id;
        }
      }

      const inquiry = await LocalDB.createInquiry({
        configurationId,
        name,
        email,
        phone,
        message,
        productSlug,
        configSnapshot,
        source,
      });

      res.status(201).json({
        success: true,
        data: { inquiryId: inquiry.id },
        message: 'Inquiry submitted successfully',
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // ─── ADMIN CONSOLE ROUTES ──────────────────────────────────
  
  // POST /api/admin/login
  app.post('/api/admin/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      const admin = await LocalDB.getAdminUser();
      
      if (admin.email.toLowerCase() === email.toLowerCase() && admin.passwordPlain === password) {
        return res.json({ success: true, message: 'Login successful' });
      }
      return res.status(401).json({ success: false, error: 'Invalid email or password' });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // GET /api/admin/settings
  app.get('/api/admin/settings', async (req, res) => {
    try {
      const settings = await LocalDB.getAdminSettings();
      res.json({ success: true, data: settings });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // POST /api/admin/settings
  app.post('/api/admin/settings', async (req, res) => {
    try {
      const { arBgUrl, cushionCount, legThickness, legHeight, modelScale } = req.body;
      const updated = await LocalDB.updateAdminSettings({
        arBgUrl,
        cushionCount: cushionCount ? Number(cushionCount) : undefined,
        legThickness: legThickness ? Number(legThickness) : undefined,
        legHeight: legHeight ? Number(legHeight) : undefined,
        modelScale: modelScale ? Number(modelScale) : undefined,
      });
      res.json({ success: true, data: updated, message: 'Admin settings updated successfully' });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // POST /api/admin/change-password
  app.post('/api/admin/change-password', async (req, res) => {
    try {
      const { email, newPassword } = req.body;
      if (!newPassword) {
        return res.status(400).json({ success: false, error: 'New password is required' });
      }
      const updated = await LocalDB.updateAdminUser(email || 'admin@novelle.com', newPassword);
      res.json({ success: true, message: 'Password updated successfully', data: { email: updated.email } });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // POST /api/admin/products/:slug
  app.post('/api/admin/products/:slug', async (req, res) => {
    try {
      const { slug } = req.params;
      const { name, collection, tagline, startingPrice, description, dimensions, fabrics, woodFinishes, images } = req.body;
      
      const updated = await LocalDB.updateProduct(slug, {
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
        return res.status(404).json({ success: false, error: 'Product not found' });
      }
      res.json({ success: true, data: updated, message: 'Product updated successfully' });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message || 'Internal server error' });
    }
  });

  // ─── Vite Middleware integration ─────────────────────────
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] Running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[Server] Critical boot failure:', err);
});
