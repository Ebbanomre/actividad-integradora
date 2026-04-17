import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, PropsWithChildren, useContext, useEffect, useReducer, useState } from 'react';

import { buildDaySummary } from '../utils/analytics';
import { getDateKey } from '../utils/date';
import { AppState, ProductDraft, SaleItem } from '../types/models';

type AppContextValue = {
  state: AppState;
  isHydrated: boolean;
  upsertProduct: (draft: ProductDraft) => void;
  deleteProduct: (productId: string) => void;
  registerSale: (items: SaleItem[]) => void;
  closeDay: (dateKey?: string) => void;
};

type Action =
  | { type: 'hydrate'; payload: AppState }
  | { type: 'upsert-product'; payload: ProductDraft }
  | { type: 'delete-product'; payload: { productId: string } }
  | { type: 'register-sale'; payload: { items: SaleItem[] } }
  | { type: 'close-day'; payload: { dateKey: string } };

const STORAGE_KEY = 'cooperativa-carmen-state-v1';

const starterState: AppState = {
  products: [
    {
      id: 'prod-1',
      name: 'Pan dulce',
      price: 14,
      note: 'Venta rápida de mostrador',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'prod-2',
      name: 'Leche',
      price: 28,
      note: 'Presentación individual',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'prod-3',
      name: 'Refresco',
      price: 22,
      note: 'Botella 600 ml',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  sales: [],
  dayClosures: [],
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'hydrate':
      return action.payload;
    case 'upsert-product': {
      const now = new Date().toISOString();
      const price = Number(action.payload.price);

      if (action.payload.id) {
        return {
          ...state,
          products: state.products.map((product) =>
            product.id === action.payload.id
              ? {
                  ...product,
                  name: action.payload.name.trim(),
                  price,
                  imageUri: action.payload.imageUri,
                  note: action.payload.note?.trim(),
                  updatedAt: now,
                }
              : product,
          ),
        };
      }

      return {
        ...state,
        products: [
          {
            id: `prod-${Math.random().toString(36).slice(2, 10)}`,
            name: action.payload.name.trim(),
            price,
            imageUri: action.payload.imageUri,
            note: action.payload.note?.trim(),
            createdAt: now,
            updatedAt: now,
          },
          ...state.products,
        ],
      };
    }
    case 'delete-product':
      return {
        ...state,
        products: state.products.filter((product) => product.id !== action.payload.productId),
      };
    case 'register-sale': {
      const total = action.payload.items.reduce((sum, item) => sum + item.subtotal, 0);

      return {
        ...state,
        sales: [
          {
            id: `sale-${Math.random().toString(36).slice(2, 10)}`,
            createdAt: new Date().toISOString(),
            items: action.payload.items,
            total,
          },
          ...state.sales,
        ],
      };
    }
    case 'close-day': {
      const summary = buildDaySummary(state, action.payload.dateKey);
      const closure = {
        ...summary,
        generatedAt: new Date().toISOString(),
      };

      return {
        ...state,
        dayClosures: [
          closure,
          ...state.dayClosures.filter((item) => item.dateKey !== action.payload.dateKey),
        ],
      };
    }
    default:
      return state;
  }
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(reducer, starterState);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    async function hydrate() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);

        if (raw) {
          dispatch({ type: 'hydrate', payload: JSON.parse(raw) as AppState });
        }
      } finally {
        setIsHydrated(true);
      }
    }

    hydrate();
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [isHydrated, state]);

  const value: AppContextValue = {
    state,
    isHydrated,
    upsertProduct: (draft) => dispatch({ type: 'upsert-product', payload: draft }),
    deleteProduct: (productId) => dispatch({ type: 'delete-product', payload: { productId } }),
    registerSale: (items) => dispatch({ type: 'register-sale', payload: { items } }),
    closeDay: (dateKey = getDateKey()) => dispatch({ type: 'close-day', payload: { dateKey } }),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }

  return context;
}