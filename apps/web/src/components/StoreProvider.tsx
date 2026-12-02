'use client';

import { makeStore, StoreProvider as ReduxProvider } from '@solar/store';
import { useState, type ReactNode } from 'react';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(makeStore);
  return <ReduxProvider store={store}>{children}</ReduxProvider>;
}
