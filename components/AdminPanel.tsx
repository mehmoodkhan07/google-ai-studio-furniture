import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useConfigStore } from '../stores/configStore';
import { 
  Lock, 
  Settings, 
  Image as ImageIcon, 
  Box, 
  Tag, 
  Plus, 
  Trash2, 
  LogOut, 
  X, 
  Check, 
  Loader2, 
  Eye, 
  RefreshCw, 
  ChevronRight,
  ShieldAlert,
  Upload
} from 'lucide-react';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const { adminSettings, productData, fetchAdminSettings, fetchProductData, setAdminSettings, setProductData } = useConfigStore();
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('admin@novelle.com');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Tabs: 'background' | 'model' | 'product' | 'account'
  const [activeTab, setActiveTab] = useState<'background' | 'model' | 'product' | 'account'>('background');
  
  // Account settings state
  const [adminEmail, setAdminEmail] = useState('admin@novelle.com');
  const [newPassword, setNewPassword] = useState('');
  const [accountSuccess, setAccountSuccess] = useState('');
  const [accountLoading, setAccountLoading] = useState(false);

  // Background state
  const [bgUrl, setBgUrl] = useState('');
  const [bgSuccess, setBgSuccess] = useState('');
  const [bgLoading, setBgLoading] = useState(false);
  const [isDraggingBg, setIsDraggingBg] = useState(false);
  const [bgUploadError, setBgUploadError] = useState('');
  const bgFileInputRef = useRef<HTMLInputElement>(null);

  // Model parameters state
  const [cushionCount, setCushionCount] = useState(3);
  const [legThickness, setLegThickness] = useState(0.06);
  const [legHeight, setLegHeight] = useState(0.24);
  const [modelScale, setModelScale] = useState(1.0);
  const [modelSuccess, setModelSuccess] = useState('');
  const [modelLoading, setModelLoading] = useState(false);

  // Product specs state
  const [pName, setPName] = useState('');
  const [pCollection, setPCollection] = useState('');
  const [pTagline, setPTagline] = useState('');
  const [pPrice, setPPrice] = useState(12400);
  const [pDesc, setPDesc] = useState('');
  const [pFabrics, setPFabrics] = useState<any[]>([]);
  const [pWoodFinishes, setPWoodFinishes] = useState<any[]>([]);
  const [pImage, setPImage] = useState('');
  const [productSuccess, setProductSuccess] = useState('');
  const [productLoading, setProductLoading] = useState(false);
  const [isDraggingProduct, setIsDraggingProduct] = useState(false);
  const [productUploadError, setProductUploadError] = useState('');
  const productFileInputRef = useRef<HTMLInputElement>(null);

  // Add material temporary state
  const [newFabricName, setNewFabricName] = useState('');
  const [newFabricColor, setNewFabricColor] = useState('#ABCDEF');
  const [newWoodName, setNewWoodName] = useState('');
  const [newWoodColor, setNewWoodColor] = useState('#8B5E4A');

  useEffect(() => {
    if (isOpen) {
      fetchAdminSettings();
      fetchProductData();
      // Check if logged in in this browser session
      const sess = sessionStorage.getItem('novelle_admin_logged');
      if (sess === 'true') {
        setIsAuthenticated(true);
      }
    }
  }, [isOpen]);

  useEffect(() => {
    if (adminSettings) {
      setBgUrl(adminSettings.arBgUrl || '');
      setCushionCount(adminSettings.cushionCount || 3);
      setLegThickness(adminSettings.legThickness || 0.06);
      setLegHeight(adminSettings.legHeight || 0.24);
      setModelScale(adminSettings.modelScale || 1.0);
    }
  }, [adminSettings]);

  useEffect(() => {
    if (productData) {
      setPName(productData.name || '');
      setPCollection(productData.collection || '');
      setPTagline(productData.tagline || '');
      setPPrice(productData.startingPrice || 12400);
      setPDesc(productData.description || '');
      setPFabrics(productData.fabrics || []);
      setPWoodFinishes(productData.woodFinishes || []);
      setPImage((productData.images && productData.images[0]) || '');
    }
  }, [productData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.success) {
        setIsAuthenticated(true);
        sessionStorage.setItem('novelle_admin_logged', 'true');
      } else {
        setAuthError(data.error || 'Invalid credentials');
      }
    } catch (err) {
      setAuthError('Connection error to administration backend');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('novelle_admin_logged');
    setPassword('');
  };

  const handleSaveBackground = async () => {
    setBgLoading(true);
    setBgSuccess('');
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ arBgUrl: bgUrl }),
      });
      const data = await res.json();
      if (data.success) {
        setAdminSettings(data.data);
        setBgSuccess('Room background updated successfully');
        setTimeout(() => setBgSuccess(''), 3000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setBgLoading(false);
    }
  };

  const handleSaveModel = async () => {
    setModelLoading(true);
    setModelSuccess('');
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cushionCount,
          legThickness,
          legHeight,
          modelScale,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setAdminSettings(data.data);
        setModelSuccess('3D Model specs updated successfully');
        setTimeout(() => setModelSuccess(''), 3000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setModelLoading(false);
    }
  };

  const handleSaveAccount = async () => {
    setAccountLoading(true);
    setAccountSuccess('');
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: adminEmail, newPassword }),
      });
      const data = await res.json();
      if (data.success) {
        setAccountSuccess('Security settings updated successfully');
        setNewPassword('');
        setTimeout(() => setAccountSuccess(''), 3000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAccountLoading(false);
    }
  };

  const handleSaveProduct = async () => {
    setProductLoading(true);
    setProductSuccess('');
    try {
      const res = await fetch('/api/admin/products/meridian-sofa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: pName,
          collection: pCollection,
          tagline: pTagline,
          startingPrice: pPrice,
          description: pDesc,
          fabrics: pFabrics,
          woodFinishes: pWoodFinishes,
          images: pImage ? [pImage] : [],
        }),
      });
      const data = await res.json();
      if (data.success) {
        setProductData(data.data);
        setProductSuccess('Product copy and materials updated live!');
        setTimeout(() => setProductSuccess(''), 3000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setProductLoading(false);
    }
  };

  const handleBgFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processBgFile(file);
    }
  };

  const processBgFile = (file: File) => {
    setBgUploadError('');
    if (!file.type.startsWith('image/')) {
      setBgUploadError('Invalid file format. Please select an image (JPEG, PNG, WEBP, etc.)');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setBgUploadError('Image exceeds the 10MB size limit. Please select a compressed file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setBgUrl(result);
      }
    };
    reader.onerror = () => {
      setBgUploadError('Could not process local image.');
    };
    reader.readAsDataURL(file);
  };

  const handleProductFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processProductFile(file);
    }
  };

  const processProductFile = (file: File) => {
    setProductUploadError('');
    if (!file.type.startsWith('image/')) {
      setProductUploadError('Invalid file format. Please select an image.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setProductUploadError('Image exceeds the 10MB size limit.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setPImage(result);
      }
    };
    reader.onerror = () => {
      setProductUploadError('Could not process local image.');
    };
    reader.readAsDataURL(file);
  };

  const addFabric = () => {
    if (!newFabricName) return;
    const id = newFabricName.toLowerCase().replace(/\s+/g, '-');
    if (pFabrics.some(f => f.id === id)) return;
    const newFab = { id, name: newFabricName, colorHex: newFabricColor, isDefault: pFabrics.length === 0 };
    setPFabrics([...pFabrics, newFab]);
    setNewFabricName('');
  };

  const removeFabric = (id: string) => {
    setPFabrics(pFabrics.filter(f => f.id !== id));
  };

  const addWood = () => {
    if (!newWoodName) return;
    const id = newWoodName.toLowerCase().replace(/\s+/g, '-');
    if (pWoodFinishes.some(w => w.id === id)) return;
    const newW = { id, name: newWoodName, colorHex: newWoodColor, isDefault: pWoodFinishes.length === 0 };
    setPWoodFinishes([...pWoodFinishes, newW]);
    setNewWoodName('');
  };

  const removeWood = (id: string) => {
    setPWoodFinishes(pWoodFinishes.filter(w => w.id !== id));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#0c0c0c]/80 backdrop-blur-md z-[999] flex items-center justify-center p-4">
      <div 
        className="bg-[#ffffff] text-[#121212] w-full max-w-4xl h-[85vh] flex flex-col rounded-[2px] border-2 border-neutral-800 shadow-2xl overflow-hidden relative"
        id="admin-console-window"
      >
        {/* Header bar */}
        <div className="border-b-2 border-neutral-800 px-6 py-4 flex justify-between items-center bg-neutral-900 text-white">
          <div className="flex items-center gap-2.5">
            <Settings className="w-5 h-5 text-[#ea580c] animate-spin-slow" />
            <span className="font-display uppercase tracking-[0.18em] text-[13px] font-black">
              Novelle Co-creation Hub // Administration Workspace
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-neutral-800 text-neutral-400 hover:text-white rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isAuthenticated ? (
          /* Login View */
          <div className="flex-1 flex flex-col items-center justify-center bg-neutral-50 px-6 py-12">
            <div className="w-full max-w-md bg-white p-8 border border-neutral-300 shadow-lg">
              <div className="flex flex-col items-center mb-6">
                <div className="w-12 h-12 rounded bg-neutral-900 flex items-center justify-center text-white mb-3 shadow">
                  <Lock className="w-5 h-5 text-[#ea580c]" />
                </div>
                <h3 className="text-lg font-display uppercase tracking-wider font-bold text-neutral-900">
                  Secure Admin Login
                </h3>
                <p className="text-xs text-neutral-500 font-mono mt-1 text-center">
                  Verify credential pair for showroom & catalog settings.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1">
                    System Username (Email)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full p-2.5 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white"
                    placeholder="admin@novelle.com"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1">
                    Security Passcode
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full p-2.5 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white"
                    placeholder="••••••••"
                  />
                </div>

                {authError && (
                  <div className="p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-mono flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>{authError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-3 bg-neutral-900 hover:bg-[#ea580c] text-white font-display uppercase tracking-widest text-xs font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {authLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Authenticating...
                    </>
                  ) : (
                    'Verify Credentials'
                  )}
                </button>
              </form>

              <div className="mt-6 pt-4 border-t border-neutral-200 text-center">
                <span className="text-[10px] font-mono text-neutral-400">
                  Demo Passcode: <span className="font-bold text-neutral-600">password123</span>
                </span>
              </div>
            </div>
          </div>
        ) : (
          /* Logged In Dashboard */
          <div className="flex-1 flex overflow-hidden">
            {/* Sidebar Controls */}
            <div className="w-[240px] border-r-2 border-neutral-800 bg-neutral-50 flex flex-col justify-between">
              <div className="p-3 space-y-1.5">
                <div className="px-3 py-2 mb-3">
                  <span className="text-[9px] font-mono tracking-[0.2em] text-[#ea580c] uppercase font-bold block">
                    Control Console
                  </span>
                  <span className="text-xs font-bold text-neutral-700 block mt-0.5">
                    Workspace Options
                  </span>
                </div>

                <button
                  onClick={() => setActiveTab('background')}
                  className={`w-full text-left px-3 py-2.5 text-xs font-mono uppercase tracking-wider flex items-center gap-2.5 rounded transition-all ${
                    activeTab === 'background'
                      ? 'bg-neutral-900 text-white font-bold'
                      : 'text-neutral-600 hover:bg-neutral-200 hover:text-neutral-950'
                  }`}
                >
                  <ImageIcon className="w-4 h-4" />
                  Room Background
                </button>

                <button
                  onClick={() => setActiveTab('model')}
                  className={`w-full text-left px-3 py-2.5 text-xs font-mono uppercase tracking-wider flex items-center gap-2.5 rounded transition-all ${
                    activeTab === 'model'
                      ? 'bg-neutral-900 text-white font-bold'
                      : 'text-neutral-600 hover:bg-neutral-200 hover:text-neutral-950'
                  }`}
                >
                  <Box className="w-4 h-4" />
                  3D Model Geometry
                </button>

                <button
                  onClick={() => setActiveTab('product')}
                  className={`w-full text-left px-3 py-2.5 text-xs font-mono uppercase tracking-wider flex items-center gap-2.5 rounded transition-all ${
                    activeTab === 'product'
                      ? 'bg-neutral-900 text-white font-bold'
                      : 'text-neutral-600 hover:bg-neutral-200 hover:text-neutral-950'
                  }`}
                >
                  <Tag className="w-4 h-4" />
                  Product Copy & Swatches
                </button>

                <button
                  onClick={() => setActiveTab('account')}
                  className={`w-full text-left px-3 py-2.5 text-xs font-mono uppercase tracking-wider flex items-center gap-2.5 rounded transition-all ${
                    activeTab === 'account'
                      ? 'bg-neutral-900 text-white font-bold'
                      : 'text-neutral-600 hover:bg-neutral-200 hover:text-neutral-950'
                  }`}
                >
                  <Lock className="w-4 h-4" />
                  Admin Passcode
                </button>
              </div>

              {/* Sidebar bottom profile */}
              <div className="p-4 border-t border-neutral-200 bg-neutral-100 flex items-center justify-between">
                <div className="truncate pr-2">
                  <span className="text-[9px] font-mono text-neutral-400 block uppercase">
                    Operator Session
                  </span>
                  <span className="text-xs font-bold text-neutral-700 truncate block">
                    {email}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  title="Logout Session"
                  className="p-2 hover:bg-red-50 hover:text-red-600 text-neutral-500 rounded border border-neutral-300 hover:border-red-200 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Dashboard Content Panel */}
            <div className="flex-1 bg-white overflow-y-auto p-8">
              <AnimatePresence mode="wait">
                {/* 1. ROOM BACKGROUND TAB */}
                {activeTab === 'background' && (
                  <motion.div
                    key="background"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-xl font-display uppercase tracking-wider font-extrabold text-neutral-900">
                        Room Background Configuration
                      </h2>
                      <p className="text-xs text-neutral-500 font-sans mt-1">
                        Configure the environmental room image where customer sofa configurations will render in the Spatial AR viewer.
                      </p>
                                 <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1">
                          Room Image URL (Unsplash or direct asset)
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={bgUrl}
                            onChange={(e) => {
                              setBgUrl(e.target.value);
                              setBgUploadError('');
                            }}
                            className="flex-1 p-2.5 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white"
                            placeholder="https://images.unsplash.com/..."
                          />
                          <button
                            onClick={() => {
                              setBgUrl('https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200');
                              setBgUploadError('');
                            }}
                            className="px-3 border border-neutral-300 hover:bg-neutral-100 text-neutral-600 text-xs font-mono flex items-center gap-1"
                            title="Reset to classic parquet room"
                          >
                            <RefreshCw className="w-3 h-3" />
                            Default
                          </button>
                        </div>
                      </div>
 
                      {/* File Upload / Drag & Drop area */}
                      <div>
                        <span className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1.5">
                          Room Photo Upload (Drag & Drop or Click)
                        </span>
                        <div 
                          className={`h-[200px] border-2 border-dashed rounded overflow-hidden relative flex flex-col items-center justify-center cursor-pointer transition-all ${
                            isDraggingBg 
                              ? 'border-[#ea580c] bg-[#ea580c]/5 scale-[1.01]' 
                              : bgUrl 
                                ? 'border-neutral-300 hover:border-neutral-800 bg-neutral-900' 
                                : 'border-neutral-300 hover:border-neutral-800 bg-neutral-50'
                          }`}
                          onDragOver={(e) => {
                            e.preventDefault();
                            setIsDraggingBg(true);
                          }}
                          onDragLeave={() => setIsDraggingBg(false)}
                          onDrop={(e) => {
                            e.preventDefault();
                            setIsDraggingBg(false);
                            const file = e.dataTransfer.files?.[0];
                            if (file) processBgFile(file);
                          }}
                          onClick={() => bgFileInputRef.current?.click()}
                        >
                          <input 
                            type="file" 
                            ref={bgFileInputRef}
                            onChange={handleBgFileChange}
                            accept="image/*"
                            className="hidden"
                          />
                          
                          {bgUrl ? (
                            <>
                              <img
                                src={bgUrl}
                                alt="Live Room background preview"
                                className="w-full h-full object-cover opacity-85"
                                onError={(e) => {
                                  (e.target as any).src = '';
                                  (e.target as any).style.display = 'none';
                                }}
                              />
                              <div className="absolute inset-0 bg-neutral-900/40 hover:bg-neutral-900/60 transition-colors flex flex-col items-center justify-center text-white text-center p-4">
                                <Upload className="w-6 h-6 mb-1.5 text-[#ea580c]" />
                                <span className="text-xs font-bold font-sans">Click or Drag & Drop to Replace Room Photo</span>
                                <span className="text-[10px] font-mono text-neutral-300 mt-0.5">JPG, PNG, WEBP, SVG</span>
                              </div>
                            </>
                          ) : (
                            <div className="flex flex-col items-center justify-center p-6 text-center">
                              <Upload className="w-8 h-8 text-neutral-400 mb-2" />
                              <span className="text-xs font-bold text-neutral-700 font-sans">Drag & drop room image here</span>
                              <span className="text-[10px] text-neutral-500 font-mono mt-1">Or click to browse files</span>
                            </div>
                          )}
                          
                          <div className="absolute bottom-2 right-2 bg-neutral-900/80 text-white text-[9px] font-mono uppercase px-2 py-1 tracking-wider pointer-events-none">
                            AR Floor Stage
                          </div>
                        </div>
 
                        {bgUploadError && (
                          <p className="text-[11px] font-mono text-red-600 mt-1.5 bg-red-50 p-2 border-l-2 border-red-500">
                            {bgUploadError}
                          </p>
                        )}
                      </div>          </div>

                      {/* Presets */}
                      <div>
                        <span className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1.5">
                          Environmental Presets
                        </span>
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { name: 'Warm Parquet Salon', url: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200' },
                            { name: 'Concrete Brutalist Loft', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200' },
                            { name: 'Sleek Penthouse Studio', url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200' }
                          ].map((preset, idx) => (
                            <button
                              key={idx}
                              onClick={() => setBgUrl(preset.url)}
                              className="p-3 border border-neutral-300 hover:border-neutral-800 text-left rounded hover:bg-neutral-50 group transition-all"
                            >
                              <span className="block text-xs font-bold text-neutral-800 group-hover:text-[#ea580c]">
                                {preset.name}
                              </span>
                              <span className="block text-[9px] font-mono text-neutral-400 mt-1 truncate">
                                {preset.url}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {bgSuccess && (
                        <div className="p-3 bg-green-50 border-l-4 border-green-500 text-green-700 text-xs font-mono flex items-center gap-2">
                          <Check className="w-4 h-4" />
                          <span>{bgSuccess}</span>
                        </div>
                      )}

                      <button
                        onClick={handleSaveBackground}
                        disabled={bgLoading}
                        className="px-6 py-3 bg-neutral-900 hover:bg-[#ea580c] text-white font-display uppercase tracking-widest text-xs font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {bgLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Updating Room stage...
                          </>
                        ) : (
                          'Save Room Background'
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* 2. 3D MODEL GEOMETRY TAB */}
                {activeTab === 'model' && (
                  <motion.div
                    key="model"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-xl font-display uppercase tracking-wider font-extrabold text-neutral-900">
                        3D Sofa Model Parameters
                      </h2>
                      <p className="text-xs text-neutral-500 font-sans mt-1">
                        Tweak the structural proportions, cushion segments, and scale of the procedural 3D model rendered across both product editor and AR viewports.
                      </p>
                    </div>

                    <div className="space-y-5 bg-neutral-50 p-6 border border-neutral-200">
                      {/* Cushion segment counts */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500">
                            Cushions Segment Count (Backrest)
                          </label>
                          <span className="text-xs font-mono font-bold bg-neutral-200 px-2 py-0.5 rounded">
                            {cushionCount} segments
                          </span>
                        </div>
                        <div className="flex gap-4">
                          {[2, 3, 4].map((cnt) => (
                            <button
                              key={cnt}
                              onClick={() => setCushionCount(cnt)}
                              className={`flex-1 py-2.5 border text-xs font-mono rounded ${
                                cushionCount === cnt
                                  ? 'border-[#ea580c] bg-[#ea580c]/10 text-[#ea580c] font-bold'
                                  : 'border-neutral-300 hover:border-neutral-800 bg-white text-neutral-600'
                              }`}
                            >
                              {cnt} Cushions
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Leg Thickness Slider */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500">
                            Timber Leg Thickness (Meters)
                          </label>
                          <span className="text-xs font-mono font-bold bg-neutral-200 px-2 py-0.5 rounded">
                            {(legThickness * 100).toFixed(0)} cm
                          </span>
                        </div>
                        <input
                          type="range"
                          min="0.04"
                          max="0.12"
                          step="0.01"
                          value={legThickness}
                          onChange={(e) => setLegThickness(Number(e.target.value))}
                          className="w-full accent-[#ea580c]"
                        />
                        <div className="flex justify-between text-[9px] font-mono text-neutral-400">
                          <span>Slender (4cm)</span>
                          <span>Chunky (12cm)</span>
                        </div>
                      </div>

                      {/* Leg Height Slider */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500">
                            Timber Leg Height (Meters)
                          </label>
                          <span className="text-xs font-mono font-bold bg-neutral-200 px-2 py-0.5 rounded">
                            {(legHeight * 100).toFixed(0)} cm
                          </span>
                        </div>
                        <input
                          type="range"
                          min="0.14"
                          max="0.34"
                          step="0.02"
                          value={legHeight}
                          onChange={(e) => setLegHeight(Number(e.target.value))}
                          className="w-full accent-[#ea580c]"
                        />
                        <div className="flex justify-between text-[9px] font-mono text-neutral-400">
                          <span>Low seating (14cm)</span>
                          <span>High seating (34cm)</span>
                        </div>
                      </div>

                      {/* Model Scale Slider */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500">
                            Model Global Scale (Multiplier)
                          </label>
                          <span className="text-xs font-mono font-bold bg-neutral-200 px-2 py-0.5 rounded">
                            {(modelScale * 100).toFixed(0)}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min="0.75"
                          max="1.25"
                          step="0.05"
                          value={modelScale}
                          onChange={(e) => setModelScale(Number(e.target.value))}
                          className="w-full accent-[#ea580c]"
                        />
                        <div className="flex justify-between text-[9px] font-mono text-neutral-400">
                          <span>Compact Scale (75%)</span>
                          <span>Monumental Scale (125%)</span>
                        </div>
                      </div>

                      {modelSuccess && (
                        <div className="p-3 bg-green-50 border-l-4 border-green-500 text-green-700 text-xs font-mono flex items-center gap-2">
                          <Check className="w-4 h-4" />
                          <span>{modelSuccess}</span>
                        </div>
                      )}

                      <button
                        onClick={handleSaveModel}
                        disabled={modelLoading}
                        className="px-6 py-3 bg-neutral-900 hover:bg-[#ea580c] text-white font-display uppercase tracking-widest text-xs font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2 w-full mt-4"
                      >
                        {modelLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Recalculating vectors...
                          </>
                        ) : (
                          'Save 3D Model Parameters'
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* 3. PRODUCT SPECIFICATIONS AND SWATCHES TAB */}
                {activeTab === 'product' && (
                  <motion.div
                    key="product"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-xl font-display uppercase tracking-wider font-extrabold text-neutral-900">
                        Product Details & curation (Page 2)
                      </h2>
                      <p className="text-xs text-neutral-500 font-sans mt-1">
                        Edit names, prices, curations, upholstery options, and solid wood textures displayed on the gallery scene (Page 2).
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1">
                          Product Name
                        </label>
                        <input
                          type="text"
                          value={pName}
                          onChange={(e) => setPName(e.target.value)}
                          className="w-full p-2 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1">
                          Collection
                        </label>
                        <input
                          type="text"
                          value={pCollection}
                          onChange={(e) => setPCollection(e.target.value)}
                          className="w-full p-2 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white"
                        />
                      </div>

                      <div className="col-span-2">
                        <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1">
                          Editorial Tagline
                        </label>
                        <input
                          type="text"
                          value={pTagline}
                          onChange={(e) => setPTagline(e.target.value)}
                          className="w-full p-2 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1">
                          Starting Price (In Currency unit, e.g. GBP)
                        </label>
                        <input
                          type="number"
                          value={pPrice}
                          onChange={(e) => setPPrice(Number(e.target.value))}
                          className="w-full p-2 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white"
                        />
                      </div>

                      <div className="col-span-2">
                        <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1">
                          Sofa Description
                        </label>
                        <textarea
                          rows={3}
                          value={pDesc}
                          onChange={(e) => setPDesc(e.target.value)}
                          className="w-full p-2 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white resize-none"
                        />
                      </div>

                      <div className="col-span-2 space-y-2">
                        <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500">
                          Product Showcase Image (Gallery Hero)
                        </label>
                        <div className="flex gap-4 items-stretch">
                          <div className="flex-1 flex flex-col justify-between space-y-3">
                            <input
                              type="text"
                              value={pImage}
                              onChange={(e) => {
                                setPImage(e.target.value);
                                setProductUploadError('');
                              }}
                              className="w-full p-2.5 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white"
                              placeholder="Direct image URL or Base64 string..."
                            />
                            
                            <div className="flex gap-2">
                              <input 
                                type="file" 
                                ref={productFileInputRef}
                                onChange={handleProductFileChange}
                                accept="image/*"
                                className="hidden"
                              />
                              <button
                                type="button"
                                onClick={() => productFileInputRef.current?.click()}
                                className="px-4 py-2 border border-neutral-300 hover:border-neutral-800 text-neutral-700 text-xs font-mono flex items-center gap-1.5 bg-white transition-all"
                              >
                                <Upload className="w-3.5 h-3.5" />
                                Browse local file
                              </button>
                              {pImage && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPImage('');
                                    setProductUploadError('');
                                  }}
                                  className="px-4 py-2 border border-neutral-300 hover:text-red-600 text-neutral-500 text-xs font-mono flex items-center gap-1.5 bg-white transition-all"
                                >
                                  Clear Image
                                </button>
                              )}
                            </div>
                            
                            {productUploadError && (
                              <p className="text-[11px] font-mono text-red-600 bg-red-50 p-2 border-l-2 border-red-500">
                                {productUploadError}
                              </p>
                            )}
                          </div>

                          {/* Interactive Drag & Drop box & Preview */}
                          <div 
                            className={`w-[160px] h-[110px] border-2 border-dashed rounded overflow-hidden relative flex flex-col items-center justify-center cursor-pointer shrink-0 transition-all ${
                              isDraggingProduct 
                                ? 'border-[#ea580c] bg-[#ea580c]/5 scale-[1.02]' 
                                : pImage 
                                  ? 'border-neutral-300 hover:border-neutral-800 bg-neutral-900' 
                                  : 'border-neutral-300 hover:border-neutral-800 bg-neutral-50'
                            }`}
                            onDragOver={(e) => {
                              e.preventDefault();
                              setIsDraggingProduct(true);
                            }}
                            onDragLeave={() => setIsDraggingProduct(false)}
                            onDrop={(e) => {
                              e.preventDefault();
                              setIsDraggingProduct(false);
                              const file = e.dataTransfer.files?.[0];
                              if (file) processProductFile(file);
                            }}
                            onClick={() => productFileInputRef.current?.click()}
                            title="Drag and drop or click to upload hero photo"
                          >
                            {pImage ? (
                              <>
                                <img src={pImage} className="w-full h-full object-cover opacity-90" alt="Product thumbnail" />
                                <div className="absolute inset-0 bg-neutral-900/30 hover:bg-neutral-900/50 transition-colors flex items-center justify-center text-white text-center p-2 opacity-0 hover:opacity-100">
                                  <Upload className="w-4 h-4 text-[#ea580c]" />
                                </div>
                              </>
                            ) : (
                              <div className="flex flex-col items-center justify-center text-center p-2">
                                <Upload className="w-5 h-5 text-neutral-400 mb-1" />
                                <span className="text-[9px] font-bold text-neutral-600 font-sans">Drag image</span>
                                <span className="text-[8px] text-neutral-400 font-mono">Or click</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-neutral-200 my-4 pt-4 space-y-6">
                      {/* FABRICS MANAGER */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <h4 className="text-xs uppercase font-mono font-bold tracking-wider text-neutral-700">
                            Manage Curated Fabrics
                          </h4>
                          <span className="text-[10px] font-mono text-neutral-400">
                            {pFabrics.length} options active
                          </span>
                        </div>

                        {/* Fabrics loop */}
                        <div className="flex flex-wrap gap-2">
                          {pFabrics.map((f, i) => (
                            <div 
                              key={f.id} 
                              className="px-3 py-2 border border-neutral-300 bg-neutral-50 rounded flex items-center gap-2 text-xs font-mono text-neutral-800 shadow-sm"
                            >
                              <span 
                                className="w-4 h-4 rounded-full border border-neutral-400" 
                                style={{ backgroundColor: f.colorHex }} 
                              />
                              <span className="font-bold">{f.name}</span>
                              <span className="text-neutral-400">({f.colorHex})</span>
                              <button 
                                onClick={() => removeFabric(f.id)}
                                className="text-neutral-400 hover:text-red-600 transition-colors ml-1 p-0.5"
                                title="Remove Fabric"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>

                        {/* Add Fabric Form */}
                        <div className="flex gap-2 items-end bg-neutral-50 p-3 border border-neutral-200">
                          <div className="flex-1">
                            <label className="block text-[8px] uppercase font-mono tracking-wider text-neutral-400 mb-0.5">
                              New Fabric Name
                            </label>
                            <input
                              type="text"
                              value={newFabricName}
                              onChange={(e) => setNewFabricName(e.target.value)}
                              placeholder="e.g. Royal Emerald Velvet"
                              className="w-full p-1.5 bg-white text-neutral-800 border border-neutral-300 font-mono text-[11px] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[8px] uppercase font-mono tracking-wider text-neutral-400 mb-0.5">
                              Color Hex
                            </label>
                            <div className="flex gap-1.5 items-center">
                              <input
                                type="color"
                                value={newFabricColor}
                                onChange={(e) => setNewFabricColor(e.target.value)}
                                className="w-7 h-7 p-0 border border-neutral-300 rounded cursor-pointer"
                              />
                              <input
                                type="text"
                                value={newFabricColor}
                                onChange={(e) => setNewFabricColor(e.target.value)}
                                placeholder="#000000"
                                className="w-16 p-1.5 bg-white text-neutral-800 border border-neutral-300 font-mono text-[11px] focus:outline-none"
                              />
                            </div>
                          </div>
                          <button
                            onClick={addFabric}
                            className="px-3 py-2 bg-neutral-800 hover:bg-[#ea580c] text-white font-mono text-xs font-bold rounded flex items-center gap-1 shrink-0"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add
                          </button>
                        </div>
                      </div>

                      {/* WOOD FINISHES MANAGER */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <h4 className="text-xs uppercase font-mono font-bold tracking-wider text-neutral-700">
                            Manage Solid Leg Finishes
                          </h4>
                          <span className="text-[10px] font-mono text-neutral-400">
                            {pWoodFinishes.length} options active
                          </span>
                        </div>

                        {/* Wood loop */}
                        <div className="flex flex-wrap gap-2">
                          {pWoodFinishes.map((w, i) => (
                            <div 
                              key={w.id} 
                              className="px-3 py-2 border border-neutral-300 bg-neutral-50 rounded flex items-center gap-2 text-xs font-mono text-neutral-800 shadow-sm"
                            >
                              <span 
                                className="w-4 h-4 rounded-full border border-neutral-400" 
                                style={{ backgroundColor: w.colorHex }} 
                              />
                              <span className="font-bold">{w.name}</span>
                              <span className="text-neutral-400">({w.colorHex})</span>
                              <button 
                                onClick={() => removeWood(w.id)}
                                className="text-neutral-400 hover:text-red-600 transition-colors ml-1 p-0.5"
                                title="Remove Leg Finish"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>

                        {/* Add Wood Form */}
                        <div className="flex gap-2 items-end bg-neutral-50 p-3 border border-neutral-200">
                          <div className="flex-1">
                            <label className="block text-[8px] uppercase font-mono tracking-wider text-neutral-400 mb-0.5">
                              Timber Leg Name
                            </label>
                            <input
                              type="text"
                              value={newWoodName}
                              onChange={(e) => setNewWoodName(e.target.value)}
                              placeholder="e.g. Dark Ebony Wood"
                              className="w-full p-1.5 bg-white text-neutral-800 border border-neutral-300 font-mono text-[11px] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[8px] uppercase font-mono tracking-wider text-neutral-400 mb-0.5">
                              Color Hex
                            </label>
                            <div className="flex gap-1.5 items-center">
                              <input
                                type="color"
                                value={newWoodColor}
                                onChange={(e) => setNewWoodColor(e.target.value)}
                                className="w-7 h-7 p-0 border border-neutral-300 rounded cursor-pointer"
                              />
                              <input
                                type="text"
                                value={newWoodColor}
                                onChange={(e) => setNewWoodColor(e.target.value)}
                                placeholder="#000000"
                                className="w-16 p-1.5 bg-white text-neutral-800 border border-neutral-300 font-mono text-[11px] focus:outline-none"
                              />
                            </div>
                          </div>
                          <button
                            onClick={addWood}
                            className="px-3 py-2 bg-neutral-800 hover:bg-[#ea580c] text-white font-mono text-xs font-bold rounded flex items-center gap-1 shrink-0"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add
                          </button>
                        </div>
                      </div>
                    </div>

                    {productSuccess && (
                      <div className="p-3 bg-green-50 border-l-4 border-green-500 text-green-700 text-xs font-mono flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        <span>{productSuccess}</span>
                      </div>
                    )}

                    <button
                      onClick={handleSaveProduct}
                      disabled={productLoading}
                      className="px-6 py-3 bg-neutral-900 hover:bg-[#ea580c] text-white font-display uppercase tracking-widest text-xs font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2 w-full"
                    >
                      {productLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Publishing updates catalog...
                        </>
                      ) : (
                        'Save and Publish Product Details (Page 2)'
                      )}
                    </button>
                  </motion.div>
                )}

                {/* 4. SECURITY PASSWORD TAB */}
                {activeTab === 'account' && (
                  <motion.div
                    key="account"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-xl font-display uppercase tracking-wider font-extrabold text-neutral-900">
                        Administration security Passcode
                      </h2>
                      <p className="text-xs text-neutral-500 font-sans mt-1">
                        Change the passcode used to log in to this administration workspace. Keep your co-creator systems safe.
                      </p>
                    </div>

                    <div className="space-y-4 max-w-md bg-neutral-50 p-6 border border-neutral-200">
                      <div>
                        <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1">
                          Current Email (Username)
                        </label>
                        <input
                          type="email"
                          value={adminEmail}
                          onChange={(e) => setAdminEmail(e.target.value)}
                          className="w-full p-2.5 bg-white text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c]"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1">
                          New Passcode
                        </label>
                        <input
                          type="password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Type new administrative password"
                          className="w-full p-2.5 bg-white text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c]"
                        />
                      </div>

                      {accountSuccess && (
                        <div className="p-3 bg-green-50 border-l-4 border-green-500 text-green-700 text-xs font-mono flex items-center gap-2">
                          <Check className="w-4 h-4" />
                          <span>{accountSuccess}</span>
                        </div>
                      )}

                      <button
                        onClick={handleSaveAccount}
                        disabled={accountLoading}
                        className="px-6 py-3 bg-neutral-900 hover:bg-[#ea580c] text-white font-display uppercase tracking-widest text-xs font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {accountLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Locking system parameters...
                          </>
                        ) : (
                          'Update Passcode Settings'
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
