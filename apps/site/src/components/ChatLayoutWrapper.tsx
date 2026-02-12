"use client";

import { ChatProvider, ChatPopup } from "@/packages/components/blocks-app/chat";

export function ChatLayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ChatProvider>
      {children}
      <ChatPopup />
    </ChatProvider>
  );
}
