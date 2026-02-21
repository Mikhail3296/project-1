'use client'

import React from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useChat } from './ChatContext'
import { ChatInterface } from './ChatInterface'
import { useResizableChatSidebar } from '@/packages/hooks/use-resizable-chat-sidebar'
import { cn } from '@/lib/utils'

function ChatSidebarRail({
  onMouseDown,
  className,
}: {
  onMouseDown: (e: React.MouseEvent) => void
  className?: string
}) {
  return (
    <button
      type="button"
      data-slot="chat-sidebar-rail"
      aria-label="Resize chat sidebar"
      tabIndex={-1}
      onMouseDown={onMouseDown}
      title="Resize chat sidebar"
      className={cn(
        'absolute inset-y-0 left-0 z-20 hidden w-4 -translate-x-1/2 cursor-e-resize transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-sidebar-border sm:flex',
        className
      )}
    />
  )
}

export function ChatSidebar() {
  const { isOpen, close } = useChat()
  const { handleMouseDown } = useResizableChatSidebar()

  return (
    <div
      className={cn(
        'group hidden shrink-0 transition-[width] duration-200 ease-linear md:block',
        isOpen ? 'w-(--chat-sidebar-width)' : 'w-0'
      )}
      data-state={isOpen ? 'expanded' : 'collapsed'}
      data-slot="chat-sidebar"
    >
      <div
        className={cn(
          'fixed inset-y-0 right-0 z-10 hidden h-svh flex-col border-l border-sidebar-border bg-background shadow-lg transition-[transform,visibility] duration-200 ease-linear md:flex',
          isOpen
            ? 'translate-x-0 visible w-(--chat-sidebar-width)'
            : 'translate-x-full invisible w-(--chat-sidebar-width)'
        )}
        role="dialog"
        aria-label="AI Chat"
      >
        {isOpen && <ChatSidebarRail onMouseDown={handleMouseDown} />}
        <div className="flex h-16 shrink-0 items-center justify-between border-b px-4">
          <span className="font-medium text-sm">AI Chat</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={close}
            aria-label="Close chat"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
          <ChatInterface />
        </div>
      </div>
    </div>
  )
}
