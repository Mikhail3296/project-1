"use client";

import { ChatProvider } from "./ChatContext";
import { ChatPopup } from "./ChatPopup";

export function ChatLayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ChatProvider>
      {children}
      <ChatPopup />
    </ChatProvider>
  );
}
