"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, User, LogOut, LayoutDashboard } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Logo } from "@/components/logo";
import { navLinks } from "@/components/header";
import { useAuth } from "@/context/AuthContext";
import { Separator } from "@/components/ui/separator";

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const { user, logout, loading } = useAuth();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="h-10 w-10">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] flex flex-col p-6">
        <div className="flex items-center gap-2 border-b pb-6">
          <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <Logo className="h-8 w-8 text-primary" />
            <span className="font-bold font-headline text-xl">MENTISA</span>
          </Link>
        </div>

        <div className="flex flex-col gap-4 py-6 overflow-y-auto flex-1">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="text-lg font-medium text-foreground hover:text-primary transition-colors px-2 py-1"
          >
            Home
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-lg font-medium text-foreground hover:text-primary transition-colors px-2 py-1"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {!loading && (
          <div className="mt-auto border-t pt-6 space-y-4">
            {user ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3 px-2">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {user.displayName?.charAt(0) || user.email?.charAt(0) || "U"}
                  </div>
                  <div className="flex flex-col overflow-hidden">
                    <span className="font-medium truncate">{user.displayName || "User"}</span>
                    <span className="text-xs text-muted-foreground truncate">{user.email}</span>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Button variant="outline" className="justify-start gap-2 h-11" asChild onClick={() => setOpen(false)}>
                    <Link href="/dashboard">
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </Link>
                  </Button>
                  <Button variant="ghost" className="justify-start gap-2 h-11 text-destructive hover:text-destructive hover:bg-destructive/5" onClick={() => {
                    logout();
                    setOpen(false);
                  }}>
                    <LogOut className="h-4 w-4" />
                    Log Out
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid gap-3">
                <Button variant="outline" className="h-11 shadow-sm" asChild onClick={() => setOpen(false)}>
                  <Link href="/login">Log In</Link>
                </Button>
                <Button className="h-11 shadow-md bg-primary" asChild onClick={() => setOpen(false)}>
                  <Link href="/signup">Get Started</Link>
                </Button>
              </div>
            )}
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
