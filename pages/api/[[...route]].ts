import type { NextApiRequest, NextApiResponse } from 'next';
import QRCode from 'qrcode';
import { LocalDB } from '../../src/db';

// Ensure database is initialized
let isDbConnected = false;
async function ensureDb() {
  if (!isDbConnected) {
    await LocalDB.connectDB();
    isDbConnected = true;
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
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
    const routeSegments = req.query.route as string[] || [];
    const method = req.method || 'GET';

    // Helper for segment matching
    const segment = (index: number) => routeSegments[index] || '';

    // Route matching logic
    // 1. GET /api/health
    if (segment(0) === 'health' && routeSegments.length === 1 && method === 'GET') {
      return res.status(200).json({
        success: true,
        status: 'ok',
        db: 'connected',
        timestamp: new Date().toISOString(),
      });
    }

    // 2. GET /api/products
    if (segment(0) === 'products' && routeSegments.length === 1 && method === 'GET') {
      const products = await LocalDB.getProducts();
      return res.status(200).json({ success: true, data: products });
    }

    // 3. GET /api/products/:slug
    if (segment(0) === 'products' && routeSegments.length === 2 && method === 'GET') {
      const slug = segment(1);
      const product = await LocalDB.getProductBySlug(slug);
      if (!product) {
        return res.status(404).json({ success: false, error: 'Product not found' });
      }
      return res.status(200).json({ success: true, data: product });
    }

    // 4. POST /api/configurations
    if (segment(0) === 'configurations' && routeSegments.length === 1 && method === 'POST') {
      const { productSlug, fabric, woodFinish, widthCm, customerName, customerEmail, source } = req.body || {};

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

      return res.status(201).json({
        success: true,
        data: {
          configId: config.configId,
          id: config.id,
        },
        message: 'Configuration saved',
      });
    }

    // 5. GET /api/configurations/:configId
    if (segment(0) === 'configurations' && routeSegments.length === 2 && method === 'GET') {
      const configId = segment(1);
      const config = await LocalDB.getConfiguration(configId, true);
      if (!config) {
        return res.status(404).json({ success: false, error: 'Configuration not found' });
      }
      return res.status(200).json({ success: true, data: config });
    }

    // 6. PATCH /api/configurations/:configId
    if (segment(0) === 'configurations' && routeSegments.length === 2 && method === 'PATCH') {
      const configId = segment(1);
      const { fabric, woodFinish, widthCm } = req.body || {};

      const updated = await LocalDB.updateConfiguration(configId, { fabric, woodFinish, widthCm });
      if (!updated) {
        return res.status(404).json({ success: false, error: 'Configuration not found' });
      }
      return res.status(200).json({ success: true, data: updated });
    }

    // 7. POST /api/collaborate
    if (segment(0) === 'collaborate' && routeSegments.length === 1 && method === 'POST') {
      const { configId, initiatorName } = req.body || {};
      if (!configId || !initiatorName) {
        return res.status(400).json({ success: false, error: 'configId and initiatorName are required' });
      }

      const session = await LocalDB.createCollaborationSession(configId, initiatorName);
      const host = req.headers.host || 'localhost:3000';
      const protocol = req.headers['x-forwarded-proto'] || 'http';
      const appUrl = process.env.APP_URL || `${protocol}://${host}`;
      
      return res.status(201).json({
        success: true,
        data: {
          shareId: session.shareId,
          shareUrl: `${appUrl}/share/${session.shareId}`,
        },
        message: 'Collaboration session created',
      });
    }

    // 8. GET /api/collaborate/:shareId
    if (segment(0) === 'collaborate' && routeSegments.length === 2 && method === 'GET') {
      const shareId = segment(1);
      const session = await LocalDB.getCollaborationSession(shareId);
      if (!session) {
        return res.status(404).json({ success: false, error: 'Session not found or expired' });
      }

      // Populate config detail inline for simplicity
      const config = await LocalDB.getConfiguration(session.configurationId);

      return res.status(200).json({
        success: true,
        data: {
          ...session,
          configuration: config,
        },
      });
    }

    // 9. POST /api/collaborate/:shareId/message
    if (segment(0) === 'collaborate' && segment(2) === 'message' && routeSegments.length === 3 && method === 'POST') {
      const shareId = segment(1);
      const { senderName, text, configSnapshot } = req.body || {};

      if (!senderName || !text) {
        return res.status(400).json({ success: false, error: 'senderName and text are required' });
      }

      const message = await LocalDB.addCollaborationMessage(shareId, senderName, text, configSnapshot);
      if (!message) {
        return res.status(404).json({ success: false, error: 'Session not found or closed' });
      }

      return res.status(200).json({ success: true, data: { message }, message: 'Message sent' });
    }

    // 10. PATCH /api/collaborate/:shareId/config
    if (segment(0) === 'collaborate' && segment(2) === 'config' && routeSegments.length === 3 && method === 'PATCH') {
      const shareId = segment(1);
      const { fabric, woodFinish } = req.body || {};

      const session = await LocalDB.getCollaborationSession(shareId);
      if (!session) {
        return res.status(404).json({ success: false, error: 'Session not found' });
      }

      const updatedConfig = await LocalDB.updateConfiguration(session.configurationId, { fabric, woodFinish });
      return res.status(200).json({ success: true, data: updatedConfig });
    }

    // 11. POST /api/qr/generate
    if (segment(0) === 'qr' && segment(1) === 'generate' && routeSegments.length === 2 && method === 'POST') {
      const { configId, showroomId } = req.body || {};
      if (!configId) {
        return res.status(400).json({ success: false, error: 'configId is required' });
      }

      const scan = await LocalDB.createShowroomScan(configId, showroomId || 'default');
      const host = req.headers.host || 'localhost:3000';
      const protocol = req.headers['x-forwarded-proto'] || 'http';
      const appUrl = process.env.APP_URL || `${protocol}://${host}`;
      const qrUrl = `${appUrl}/showroom/scan/${scan.qrToken}`;

      // Generate SVG of QR Code
      const qrSvg = await QRCode.toString(qrUrl, {
        type: 'svg',
        errorCorrectionLevel: 'M',
        margin: 2,
        color: { dark: '#1A1916', light: '#FAF8F4' },
      });

      return res.status(201).json({
        success: true,
        data: {
          qrToken: scan.qrToken,
          qrUrl,
          qrSvg,
        },
      });
    }

    // 12. GET /api/qr/:token
    if (segment(0) === 'qr' && routeSegments.length === 2 && method === 'GET') {
      const token = segment(1);
      const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0] || req.socket.remoteAddress || '127.0.0.1';
      const userAgent = req.headers['user-agent'] || '';

      const scan = await LocalDB.getAndLogShowroomScan(token, ip, userAgent);
      if (!scan) {
        return res.status(404).json({ success: false, error: 'QR code invalid or expired' });
      }

      const config = await LocalDB.getConfiguration(scan.configurationId);
      return res.status(200).json({
        success: true,
        data: {
          configuration: config,
          showroomId: scan.showroomId,
        },
      });
    }

    // 13. POST /api/architect
    if (segment(0) === 'architect' && routeSegments.length === 1 && method === 'POST') {
      const { architectName, architectEmail, clientName, clientEmail, productSlug, config } = req.body || {};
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

      const host = req.headers.host || 'localhost:3000';
      const protocol = req.headers['x-forwarded-proto'] || 'http';
      const appUrl = process.env.APP_URL || `${protocol}://${host}`;
      
      return res.status(201).json({
        success: true,
        data: {
          sessionId: session.sessionId,
          sessionUrl: `${appUrl}/architect/${session.sessionId}`,
        },
      });
    }

    // 14. GET /api/architect/:sessionId
    if (segment(0) === 'architect' && routeSegments.length === 2 && method === 'GET') {
      const sessionId = segment(1);
      const session = await LocalDB.getArchitectSession(sessionId);
      if (!session) {
        return res.status(404).json({ success: false, error: 'Session not found' });
      }
      return res.status(200).json({ success: true, data: session });
    }

    // 15. PATCH /api/architect/:sessionId
    if (segment(0) === 'architect' && routeSegments.length === 2 && method === 'PATCH') {
      const sessionId = segment(1);
      const { fabricId, fabricName, fabricColorHex, woodFinishId, woodFinishName, woodFinishColorHex, widthCm, changedBy } = req.body || {};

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

      return res.status(200).json({ success: true, data: { currentConfig: updated.currentConfig } });
    }

    // 16. POST /api/architect/:sessionId/finalise
    if (segment(0) === 'architect' && segment(2) === 'finalise' && routeSegments.length === 3 && method === 'POST') {
      const sessionId = segment(1);
      const session = await LocalDB.finaliseArchitectSession(sessionId);
      if (!session) {
        return res.status(404).json({ success: false, error: 'Session not found or already finalised' });
      }
      return res.status(200).json({ success: true, data: { status: session.status, finalisedAt: session.finalisedAt } });
    }

    // 17. POST /api/inquiries
    if (segment(0) === 'inquiries' && routeSegments.length === 1 && method === 'POST') {
      const { configId, name, email, phone, message, productSlug, source } = req.body || {};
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

      return res.status(201).json({
        success: true,
        data: { inquiryId: inquiry.id },
        message: 'Inquiry submitted successfully',
      });
    }

    // ─── ADMIN CONSOLE ROUTES ──────────────────────────────────
    
    // 18. POST /api/admin/login
    if (segment(0) === 'admin' && segment(1) === 'login' && routeSegments.length === 2 && method === 'POST') {
      const { email, password } = req.body || {};
      const admin = await LocalDB.getAdminUser();
      
      if (admin.email.toLowerCase() === email.toLowerCase() && admin.passwordPlain === password) {
        return res.status(200).json({ success: true, message: 'Login successful' });
      }
      return res.status(401).json({ success: false, error: 'Invalid email or password' });
    }

    // 19. GET /api/admin/settings
    if (segment(0) === 'admin' && segment(1) === 'settings' && routeSegments.length === 2 && method === 'GET') {
      const settings = await LocalDB.getAdminSettings();
      return res.status(200).json({ success: true, data: settings });
    }

    // 20. POST /api/admin/settings
    if (segment(0) === 'admin' && segment(1) === 'settings' && routeSegments.length === 2 && method === 'POST') {
      const { arBgUrl, cushionCount, legThickness, legHeight, modelScale } = req.body || {};
      const updated = await LocalDB.updateAdminSettings({
        arBgUrl,
        cushionCount: cushionCount ? Number(cushionCount) : undefined,
        legThickness: legThickness ? Number(legThickness) : undefined,
        legHeight: legHeight ? Number(legHeight) : undefined,
        modelScale: modelScale ? Number(modelScale) : undefined,
      });
      return res.status(200).json({ success: true, data: updated, message: 'Admin settings updated successfully' });
    }

    // 21. POST /api/admin/change-password
    if (segment(0) === 'admin' && segment(1) === 'change-password' && routeSegments.length === 2 && method === 'POST') {
      const { email, newPassword } = req.body || {};
      if (!newPassword) {
        return res.status(400).json({ success: false, error: 'New password is required' });
      }
      const updated = await LocalDB.updateAdminUser(email || 'admin@novelle.com', newPassword);
      return res.status(200).json({ success: true, message: 'Password updated successfully', data: { email: updated.email } });
    }

    // 22. POST /api/admin/products/:slug
    if (segment(0) === 'admin' && segment(1) === 'products' && routeSegments.length === 3 && method === 'POST') {
      const slug = segment(2);
      const { name, collection, tagline, startingPrice, description, dimensions, fabrics, woodFinishes, images } = req.body || {};
      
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
      return res.status(200).json({ success: true, data: updated, message: 'Product updated successfully' });
    }

    // No matching API endpoint
    return res.status(404).json({ success: false, error: 'API endpoint not found' });

  } catch (err: any) {
    console.error('API Error:', err);
    return res.status(500).json({ success: false, error: err.message || 'Internal server error' });
  }
}
