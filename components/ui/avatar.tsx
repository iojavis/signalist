"use client"

import * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"

import { cn } from "@/lib/utils"

/**
 * Renders a styled Avatar container that serves as the root for avatar content.
 *
 * @param className - Additional CSS classes to merge with the component's default avatar styling
 * @returns A Radix Avatar Root element with avatar sizing, rounded shape, overflow handling, and any additional props applied
 */
function Avatar({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(
        "relative flex size-8 shrink-0 overflow-hidden rounded-full",
        className
      )}
      {...props}
    />
  )
}

/**
 * Renders an avatar image that fills the avatar container and maintains a square aspect ratio.
 *
 * @param className - Additional CSS class names to append to the default image classes
 * @returns A React element rendering an avatar image that fills its container and preserves a square aspect ratio
 */
function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full", className)}
      {...props}
    />
  )
}

/**
 * Renders centered fallback content inside a rounded avatar container when an image is unavailable.
 *
 * Merges the provided `className` with the component's default styling and forwards all other props
 * to the underlying Radix Avatar Fallback primitive.
 *
 * @param className - Additional CSS classes to merge with the component's default styles
 * @returns A React element for the avatar fallback content
 */
function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "bg-muted flex size-full items-center justify-center rounded-full",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback }