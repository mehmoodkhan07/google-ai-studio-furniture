import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface AdminSettings {
  arBgUrl: string;
  cushionCount: number;
  legThickness: number;
  legHeight: number;
  modelScale: number;
}

interface ConfigState {
  productSlug: string;
  fabric: { id: string; name: string; colorHex: string };
  woodFinish: { id: string; name: string; colorHex: string };
  widthCm: number;
  savedConfigId: string | null;
  adminSettings: AdminSettings | null;
  productData: any | null;
  setFabric: (fabric: ConfigState['fabric']) => void;
  setWoodFinish: (wood: ConfigState['woodFinish']) => void;
  setWidth: (w: number) => void;
  setSavedConfigId: (id: string | null) => void;
  setAdminSettings: (settings: AdminSettings) => void;
  setProductData: (data: any) => void;
  fetchAdminSettings: () => Promise<void>;
  fetchProductData: () => Promise<void>;
}

export const useConfigStore = create<ConfigState>()(
  persist(
    (set, get) => ({
      productSlug: 'meridian-sofa',
      fabric: { id: 'ivory-linen', name: 'Ivory Linen', colorHex: '#D9CFC0' },
      woodFinish: { id: 'natural-oak', name: 'Natural Oak', colorHex: '#C4A882' },
      widthCm: 248,
      savedConfigId: null,
      adminSettings: {
        arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
        cushionCount: 3,
        legThickness: 0.06,
        legHeight: 0.24,
        modelScale: 1.0,
      },
      productData: null,
      setFabric: (fabric) => set({ fabric }),
      setWoodFinish: (woodFinish) => set({ woodFinish }),
      setWidth: (widthCm) => set({ widthCm }),
      setSavedConfigId: (savedConfigId) => set({ savedConfigId }),
      setAdminSettings: (adminSettings) => set({ adminSettings }),
      setProductData: (productData) => set({ productData }),
      fetchAdminSettings: async () => {
        try {
          const res = await fetch('/api/admin/settings');
          const d = await res.json();
          if (d.success && d.data) {
            set({ adminSettings: d.data });
          }
        } catch (e) {
          console.error('Failed to fetch admin settings:', e);
        }
      },
      fetchProductData: async () => {
        try {
          const res = await fetch(`/api/products/${get().productSlug}`);
          const d = await res.json();
          if (d.success && d.data) {
            set({ productData: d.data });
            
            // Adjust defaults if needed
            const currentFabric = get().fabric;
            const currentWood = get().woodFinish;
            
            // Check if current fabric is in the list, otherwise select default
            const hasFabric = d.data.fabrics?.some((f: any) => f.id === currentFabric.id);
            if (!hasFabric && d.data.fabrics?.length > 0) {
              const def = d.data.fabrics.find((f: any) => f.isDefault) || d.data.fabrics[0];
              set({ fabric: { id: def.id, name: def.name, colorHex: def.colorHex } });
            }

            // Check if current wood finish is in the list, otherwise select default
            const hasWood = d.data.woodFinishes?.some((w: any) => w.id === currentWood.id);
            if (!hasWood && d.data.woodFinishes?.length > 0) {
              const def = d.data.woodFinishes.find((w: any) => w.isDefault) || d.data.woodFinishes[0];
              set({ woodFinish: { id: def.id, name: def.name, colorHex: def.colorHex } });
            }
          }
        } catch (e) {
          console.error('Failed to fetch product data:', e);
        }
      },
    }),
    { 
      name: 'novelle-config',
      partialize: (state) => ({
        fabric: state.fabric,
        woodFinish: state.woodFinish,
        widthCm: state.widthCm,
        savedConfigId: state.savedConfigId,
      }),
    }
  )
);
