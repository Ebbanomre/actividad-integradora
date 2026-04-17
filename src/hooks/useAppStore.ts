import { useAppContext } from '../context/AppContext';

export function useAppStore() {
  return useAppContext();
}