"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/src/lib/utils"

export interface NavLinkProps extends React.ComponentPropsWithoutRef<typeof Link> {
  activeClassName?: string
  pendingClassName?: string
}

const NavLink = React.forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ className, activeClassName, pendingClassName, href, ...props }, ref) => {
    const pathname = usePathname()
    const isActive = pathname === href || pathname?.startsWith(href + "/")

    return (
      <Link
        ref={ref}
        href={href}
        className={cn(
          typeof className === "function"
            ? className({ isActive, isPending: false })
            : className,
          isActive && activeClassName
        )}
        {...props}
      />
    )
  }
)

NavLink.displayName = "NavLink"

export { NavLink }
