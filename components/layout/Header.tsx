'use client';

import * as React from 'react';
import { Bell, ChevronDown } from 'lucide-react';
import { cn, getInitials, getAvatarColor, getVietnameseDate } from '@/lib/utils';
import { currentUser, notifications } from '@/data/mock-data';

export function Header() {
  const [notifOpen, setNotifOpen] = React.useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="h-14 bg-surface border-b border-border flex items-center justify-between px-4 lg:px-6 shrink-0">
      {/* Date */}
      <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
        <span>{getVietnameseDate()}</span>
      </div>

      {/* Mobile logo */}
      <div className="flex items-center gap-2 sm:hidden">
        <div className="h-7 w-7 rounded-md bg-primary flex items-center justify-center">
          <span className="text-white font-bold text-xs">B</span>
        </div>
        <span className="font-semibold text-sm">Báo Giá</span>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative h-9 w-9 flex items-center justify-center rounded-lg hover:bg-accent transition-colors"
          >
            <Bell className="h-5 w-5 text-muted-foreground" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 min-w-[16px] px-1 flex items-center justify-center bg-danger text-white text-[10px] font-bold rounded-full">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
              <div className="absolute right-0 top-full mt-1 w-80 bg-surface border border-border rounded-[var(--radius-lg)] shadow-xl z-50 animate-scale-in overflow-hidden">
                <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                  <h3 className="font-semibold text-sm">Thông báo</h3>
                  {unreadCount > 0 && (
                    <span className="text-xs text-muted-foreground">{unreadCount} chưa đọc</span>
                  )}
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.slice(0, 5).map((notif) => (
                    <div
                      key={notif.id}
                      className={cn(
                        'px-4 py-3 border-b border-border last:border-0 hover:bg-accent/50 transition-colors cursor-pointer',
                        !notif.read && 'bg-blue-50/50'
                      )}
                    >
                      <div className="flex items-start gap-2">
                        {!notif.read && <div className="mt-1.5 h-2 w-2 rounded-full bg-primary shrink-0" />}
                        <div className={cn('flex-1 min-w-0', !notif.read && 'ml-0')}>
                          <p className="text-sm font-medium text-foreground">{notif.title}</p>
                          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{notif.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* User */}
        <button className="flex items-center gap-2 h-9 pl-2 pr-1.5 rounded-lg hover:bg-accent transition-colors">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-foreground leading-tight">{currentUser.name}</p>
            <p className="text-xs text-muted-foreground capitalize">{currentUser.role === 'sales' ? 'Nhân viên bán hàng' : currentUser.role}</p>
          </div>
          <div
            className={cn(
              'h-8 w-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0',
              getAvatarColor(currentUser.name)
            )}
          >
            {getInitials(currentUser.name)}
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground hidden sm:block" />
        </button>
      </div>
    </header>
  );
}
