import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { PRODUCTS, type Product } from "../data/products";

interface RateEntry {
  rate: number | null;
  unit: string;
}

type RateMap = Record<string, RateEntry>;

const STORAGE_KEY = "mann_org_rates_v1";

function loadRates(): RateMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as RateMap;
  } catch {
    return {};
  }
}

interface ProductsContextValue {
  products: Product[];
  getRate: (id: string) => RateEntry | undefined;
  setRate: (id: string, rate: number | null, unit: string) => void;
  saveAll: (updates: Record<string, RateEntry>) => void;
}

const ProductsContext = createContext<ProductsContextValue | null>(null);

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [rates, setRates] = useState<RateMap>(() => loadRates());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rates));
  }, [rates]);

  const products = useMemo(() => PRODUCTS, []);

  const getRate = (id: string) => rates[id];

  const setRate = (id: string, rate: number | null, unit: string) => {
    setRates((prev) => ({ ...prev, [id]: { rate, unit } }));
  };

  const saveAll = (updates: Record<string, RateEntry>) => {
    setRates((prev) => ({ ...prev, ...updates }));
  };

  return (
    <ProductsContext.Provider value={{ products, getRate, setRate, saveAll }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error("useProducts must be used within ProductsProvider");
  return ctx;
}
