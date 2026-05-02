"use client";

import React, { createContext, useContext, useState } from "react";

// 1. Definisi Tipe untuk TypeScript
interface TabsContextType {
  activeTab: string;
  setActiveTab: (value: string) => void;
}

interface TabsProps {
  children: React.ReactNode;
  defaultValue?: string;
}

// 2. Context untuk komunikasi antar komponen
const TabsContext = createContext<TabsContextType | undefined>(undefined);

// 3. Komponen Utama (Root)
export function Tabs({ children, defaultValue = "profil" }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultValue);

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className="w-full mt-10 flex flex-col">{children}</div>
    </TabsContext.Provider>
  );
}

// 4. Wadah Tombol (Mencegah konten di samping tombol)
export function TabList({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full flex items-center gap-2 overflow-x-auto flex-nowrap border-b border-gray-100 pb-4 no-scrollbar scroll-smooth">
      {children}
    </div>
  );
}

// 5. Komponen Tombol Tab
export function Tab({
  children,
  value,
}: {
  children: React.ReactNode;
  value: string;
}) {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error("Tab harus digunakan di dalam komponen Tabs");
  }

  const { activeTab, setActiveTab } = context;
  const isActive = activeTab === value;

  return (
    <button
      type="button"
      onClick={() => setActiveTab(value)}
      // flex-shrink-0: Mencegah tombol gepeng saat layar sempit
      // whitespace-nowrap: Mencegah teks turun ke bawah
      className={`px-5 py-4 rounded-full transition-all duration-300 mx-2 whitespace-nowrap flex-shrink-0 text-sm font-semibold ${
        isActive
          ? "bg-secondary text-white shadow-lg shadow-secondary/40 scale-105 active:scale-95"
          : "bg-primary/10 text-black hover:bg-primary/20"
      }`}
    >
      {children}
    </button>
  );
}

// 6. Komponen Isi Konten
export function TabContent({
  children,
  value,
}: {
  children: React.ReactNode;
  value: string;
}) {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error("TabContent harus digunakan di dalam komponen Tabs");
  }

  const { activeTab } = context;

  if (activeTab !== value) return null;

  return (
    <div className="mt-6 w-full animate-in fade-in slide-in-from-bottom-2 duration-300">
      {children}
    </div>
  );
}
