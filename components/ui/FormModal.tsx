'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './Button';

interface FormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  children: React.ReactNode;
  footer?: React.ReactNode;
  loading?: boolean;
  onSubmit?: () => void;
  submitLabel?: string;
  submitVariant?: 'primary' | 'success' | 'warning' | 'danger';
  showFooter?: boolean;
}

const sizeClasses: Record<string, string> = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
  '2xl': 'max-w-6xl',
  full: 'max-w-[95vw] max-h-[95vh]',
};

export function FormModal({
  open,
  onOpenChange,
  title,
  description,
  size = 'md',
  children,
  footer,
  loading,
  onSubmit,
  submitLabel = 'Luu',
  submitVariant = 'primary',
  showFooter = true,
}: FormModalProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm animate-fade-in" />
        <DialogPrimitive.Content
          className={cn(
            'fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2',
            'bg-surface rounded-[var(--radius-xl)] shadow-xl animate-scale-in',
            'flex flex-col max-h-[90vh]',
            sizeClasses[size] || 'max-w-lg'
          )}
        >
          <div className="px-6 py-4 border-b border-border shrink-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <DialogPrimitive.Title className="text-lg font-semibold text-foreground">
                  {title}
                </DialogPrimitive.Title>
                {description && (
                  <p className="text-sm text-muted-foreground mt-1">{description}</p>
                )}
              </div>
              <DialogPrimitive.Close className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-accent transition-colors shrink-0">
                <X className="h-4 w-4 text-muted-foreground" />
              </DialogPrimitive.Close>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4">{children}</div>

          {showFooter && (
            <div className="px-6 py-4 border-t border-border shrink-0 bg-slate-50 rounded-b-[var(--radius-xl)]">
              {footer || (
                <div className="flex items-center justify-end gap-3">
                  <Button variant="outline" onClick={() => onOpenChange(false)}>
                    Huy
                  </Button>
                  {onSubmit && (
                    <Button
                      variant={submitVariant}
                      onClick={onSubmit}
                      loading={loading}
                    >
                      {submitLabel}
                    </Button>
                  )}
                </div>
              )}
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'warning' | 'danger' | 'primary';
  onConfirm: () => void;
  loading?: boolean;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = 'Xac nhan',
  cancelLabel = 'Huy',
  variant = 'warning',
  onConfirm,
  loading,
}: ConfirmDialogProps) {
  const iconColors: Record<string, string> = {
    warning: 'text-warning bg-amber-50',
    danger: 'text-danger bg-red-50',
    primary: 'text-primary bg-blue-50',
  };

  const icons: Record<string, React.ReactNode> = {
    warning: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    danger: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    primary: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };

  const buttonVariants: Record<string, 'warning' | 'danger' | 'primary'> = {
    warning: 'warning',
    danger: 'danger',
    primary: 'primary',
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm animate-fade-in" />
        <DialogPrimitive.Content
          className={cn(
            'fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2',
            'w-full max-w-sm bg-surface rounded-[var(--radius-xl)] shadow-xl animate-scale-in',
            'p-6 text-center'
          )}
        >
          <div className={cn('h-14 w-14 rounded-full flex items-center justify-center mx-auto mb-4', iconColors[variant])}>
            {icons[variant]}
          </div>
          <DialogPrimitive.Title className="text-lg font-semibold text-foreground mb-2">
            {title}
          </DialogPrimitive.Title>
          {description && (
            <p className="text-sm text-muted-foreground mb-6">{description}</p>
          )}
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              {cancelLabel}
            </Button>
            <Button
              variant={buttonVariants[variant]}
              className="flex-1"
              onClick={onConfirm}
              loading={loading}
            >
              {confirmLabel}
            </Button>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
