'use client'

import * as React from 'react'
import Link from 'next/link'
import { Slot, Dialog as RadixDialog } from 'radix-ui'
import { cva, type VariantProps } from 'class-variance-authority'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { X } from 'lucide-react'

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))

const buttonVariants = cva('button', {
  variants: {
    variant: { primary: 'button-primary', outline: 'button-outline', ghost: 'button-ghost', subtle: 'button-subtle', danger: 'button-danger' },
    size: { default: 'button-large', sm: 'button-small', icon: 'button-icon' },
  },
  defaultVariants: { variant: 'primary', size: 'default' },
})

type ButtonProps = React.ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }

export function Button({ className, variant, size, asChild, type, ...props }: ButtonProps) {
  const Component = asChild ? Slot.Root : 'button'
  return <Component data-slot="button" className={cn(buttonVariants({ variant, size }), className)} type={asChild ? undefined : (type ?? 'button')} {...props} />
}

export function ButtonLink({ href, children, ...props }: Omit<ButtonProps, 'children' | 'asChild'> & { href: string; children: React.ReactNode }) {
  return <Button asChild {...props}><Link href={href}>{children}</Link></Button>
}

export function Input({ className, ...props }: React.ComponentProps<'input'>) {
  return <input data-slot="input" className={cn('input', className)} {...props} />
}

export function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return <textarea data-slot="textarea" className={cn('input textarea', className)} {...props} />
}

export function Modal({ title, description, open, onOpenChange, children, className }: {
  className?: string; title: string; description?: string; open: boolean; onOpenChange: (open: boolean) => void; children: React.ReactNode
}) {
  return <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="modal-overlay" />
      <RadixDialog.Content className={cn('modal-content', className)} aria-describedby={description ? undefined : 'dialog-description'}>
        <div className="row between gap-4">
          <RadixDialog.Title className="heading-2">{title}</RadixDialog.Title>
          <RadixDialog.Close asChild><Button variant="ghost" size="icon" aria-label="Закрыть"><X size={20} /></Button></RadixDialog.Close>
        </div>
        {description ? <RadixDialog.Description className="muted">{description}</RadixDialog.Description> : <span id="dialog-description" className="sr-only">{title}</span>}
        {children}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  </RadixDialog.Root>
}
