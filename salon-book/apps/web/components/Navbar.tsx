"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { LogOut, Menu, UserRound, X } from "lucide-react"

import type { SalonBookRole, SalonBookSession, SalonBookUser } from "@/lib/auth"
import { useToast } from "@/components/toast-provider"

type NavLink = {
  label: string
  href: string
}

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Browse Services", href: "/services" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
]

const sessionEventName = "salonbook:auth-session"

export function dispatchAuthSessionChange() {
  window.dispatchEvent(new CustomEvent(sessionEventName))
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "U"
}

function normalizeRole(value: unknown): SalonBookRole | undefined {
  return value === "admin" || value === "customer" ? value : undefined
}

async function fetchSession(): Promise<SalonBookSession | null> {
  const response = await fetch("/api/auth/get-session", {
    credentials: "include",
    cache: "no-store",
  })

  if (response.status === 401 || response.status === 404) return null
  if (!response.ok) throw new Error("Unable to resolve session")

  const data: unknown = await response.json()
  if (!data || typeof data !== "object") return null

  const record = data as Record<string, unknown>
  const rawUser = record.user
  if (!rawUser || typeof rawUser !== "object") return null

  const userRecord = rawUser as Record<string, unknown>
  if (typeof userRecord.id !== "string" || typeof userRecord.name !== "string") return null

  const user: SalonBookUser = {
    id: userRecord.id,
    name: userRecord.name,
    email: typeof userRecord.email === "string" ? userRecord.email : undefined,
    image: typeof userRecord.image === "string" ? userRecord.image : null,
    role: normalizeRole(userRecord.role),
  }

  return { user }
}

async function signOut(): Promise<void> {
  const response = await fetch("/api/auth/sign-out", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  })

  if (!response.ok) {
    throw new Error("Unable to sign out")
  }
}

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { toast } = useToast()
  const [session, setSession] = React.useState<SalonBookSession | null>(null)
  const [sessionLoading, setSessionLoading] = React.useState(true)
  const [profileOpen, setProfileOpen] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [loggingOut, setLoggingOut] = React.useState(false)
  const profileRef = React.useRef<HTMLDivElement>(null)

  const resolveSession = React.useCallback(async () => {
    setSessionLoading(true)
    try {
      setSession(await fetchSession())
    } catch {
      setSession(null)
    } finally {
      setSessionLoading(false)
    }
  }, [])

  React.useEffect(() => {
    void resolveSession()

    const onAuthChange = () => void resolveSession()
    const onFocus = () => void resolveSession()

    window.addEventListener(sessionEventName, onAuthChange)
    window.addEventListener("storage", onAuthChange)
    window.addEventListener("focus", onFocus)

    return () => {
      window.removeEventListener(sessionEventName, onAuthChange)
      window.removeEventListener("storage", onAuthChange)
      window.removeEventListener("focus", onFocus)
    }
  }, [resolveSession])

  React.useEffect(() => {
    setProfileOpen(false)
    setMobileOpen(false)
  }, [pathname])

  React.useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false)
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setProfileOpen(false)
        setMobileOpen(false)
      }
    }

    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [])

  async function handleLogout() {
    if (loggingOut) return
    setLoggingOut(true)

    try {
      await signOut()
      setSession(null)
      setProfileOpen(false)
      setMobileOpen(false)
      dispatchAuthSessionChange()
      toast("Signed out successfully")
      router.replace("/sign-in")
      router.refresh()
    } catch {
      toast("Could not sign out. Please try again.", "error")
    } finally {
      setLoggingOut(false)
    }
  }

  const dashboardHref =
    session?.user.role === "admin"
      ? "/dashboard/admin"
      : "/dashboard/customer"

  return (
    <header className="sticky top-0 z-50 border-b border-[#C9C2B6] bg-[#FAF8F5]/95 backdrop-blur">
      <nav className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto] items-center px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8" aria-label="Primary navigation">
        <Link
          href="/"
          className="flex items-center justify-self-start rounded-md text-xl font-bold tracking-tight text-[#141C2B] outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2"
          aria-label="SalonBook home"
        >
          <Image
            src="https://i.ibb.co.com/jkfXPDxD/Gemini-Generated-Image-431dac8c2fcf64df.jpg"
            alt=""
            width={36}
            height={36}
            unoptimized
            className="mr-2 h-9 w-9 shrink-0 rounded-full object-cover"
          />
          <span>SalonBook</span>
        </Link>

        <div className="hidden items-center justify-center gap-6 whitespace-nowrap lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-2 py-2 text-sm font-medium transition-colors outline-none hover:text-[#1B365D] focus-visible:ring-2 focus-visible:ring-[#1B365D] ${
                  active
                    ? "text-[#1B365D] underline decoration-2 underline-offset-8"
                    : "text-[#141C2B]"
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        <div className="hidden items-center justify-end gap-3 whitespace-nowrap lg:flex">
          {sessionLoading ? (
            <div className="flex h-10 items-center gap-2" aria-label="Loading account">
              <div className="h-9 w-9 animate-pulse rounded-full bg-[#EAE7E2]" />
              <div className="h-4 w-24 animate-pulse rounded bg-[#EAE7E2]" />
            </div>
          ) : session ? (
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-lg border border-transparent px-2 py-1.5 text-left text-sm text-[#141C2B] outline-none transition-colors hover:border-[#C9C2B6] hover:bg-[#EAE7E2] focus-visible:ring-2 focus-visible:ring-[#1B365D]"
              >
                {session.user.image ? (
                  <Image src={session.user.image} alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" />
                ) : (
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAE7E2] text-sm font-semibold text-[#1B365D]" aria-hidden="true">
                    {getInitials(session.user.name)}
                  </span>
                )}
                <span className="max-w-32 truncate font-medium">{session.user.name}</span>
              </button>

              {profileOpen && (
                <div role="menu" className="absolute right-0 mt-2 w-56 overflow-hidden rounded-lg border border-[#C9C2B6] bg-[#FAF8F5] p-1 shadow-lg">
                  <div className="border-b border-[#C9C2B6] px-3 py-2">
                    <p className="truncate text-sm font-semibold text-[#141C2B]">{session.user.name}</p>
                    {session.user.email && <p className="truncate text-xs text-[#475569]">{session.user.email}</p>}
                  </div>
                  <Link
                    role="menuitem"
                    href={dashboardHref}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[#141C2B] outline-none hover:bg-[#EAE7E2] focus-visible:ring-2 focus-visible:ring-[#1B365D]"
                  >
                    <UserRound className="h-4 w-4 text-[#1B365D]" />
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#141C2B] outline-none hover:bg-[#EAE7E2] focus-visible:ring-2 focus-visible:ring-[#1B365D] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <LogOut className="h-4 w-4 text-[#475569]" />
                    {loggingOut ? "Signing out..." : "Logout"}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="rounded-md px-3 py-2 text-sm font-medium text-[#1B365D] outline-none hover:bg-[#EAE7E2] focus-visible:ring-2 focus-visible:ring-[#1B365D]"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="rounded-md bg-[#1B365D] px-4 py-2 text-sm font-medium text-white outline-none transition-colors hover:bg-[#122642] focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2"
              >
                Sign Up
              </Link>
              <Link
                href="/profile"
                aria-label="Profile"
                title="Profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C9C2B6] bg-[#FAF8F5] text-[#1B365D] transition-colors hover:bg-[#EAE7E2] hover:text-[#122642] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]"
              >
                <UserRound aria-hidden="true" className="h-4 w-4" />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-self-end rounded-md text-[#141C2B] outline-none hover:bg-[#EAE7E2] focus-visible:ring-2 focus-visible:ring-[#1B365D] lg:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div id="mobile-navigation" className="border-t border-[#C9C2B6] bg-[#FAF8F5] lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-3 py-3 text-sm font-medium transition-colors hover:text-[#1B365D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] ${active ? "text-[#1B365D] underline decoration-2 underline-offset-4" : "text-[#141C2B]"}`}
                >
                  {link.label}
                </Link>
              )
            })}

            {sessionLoading ? (
              <div className="mt-2 flex items-center gap-3 px-3 py-2" aria-label="Loading account">
                <div className="h-9 w-9 animate-pulse rounded-full bg-[#EAE7E2]" />
                <div className="h-4 w-28 animate-pulse rounded bg-[#EAE7E2]" />
              </div>
            ) : session ? (
              <div className="mt-2 border-t border-[#C9C2B6] pt-3">
                <div className="mb-2 flex items-center gap-3 px-3">
                  {session.user.image ? (
                    <Image src={session.user.image} alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAE7E2] text-sm font-semibold text-[#1B365D]" aria-hidden="true">
                      {getInitials(session.user.name)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#141C2B]">{session.user.name}</p>
                    {session.user.email && <p className="truncate text-xs text-[#475569]">{session.user.email}</p>}
                  </div>
                </div>
                <Link href={dashboardHref} className="block rounded-md px-3 py-3 text-sm font-medium text-[#141C2B] hover:bg-[#EAE7E2]">
                  Dashboard
                </Link>
                <button type="button" onClick={handleLogout} disabled={loggingOut} className="block w-full rounded-md px-3 py-3 text-left text-sm font-medium text-[#141C2B] hover:bg-[#EAE7E2] disabled:opacity-60">
                  {loggingOut ? "Signing out..." : "Logout"}
                </button>
              </div>
            ) : (
              <div className="mt-2 grid grid-cols-[1fr_1fr_auto] items-center gap-2 border-t border-[#C9C2B6] pt-3">
                <Link href="/sign-in" className="rounded-md border border-[#C9C2B6] px-3 py-2.5 text-center text-sm font-medium text-[#1B365D]">
                  Sign In
                </Link>
                <Link href="/sign-up" className="rounded-md bg-[#1B365D] px-3 py-2.5 text-center text-sm font-medium text-white">
                  Sign Up
                </Link>
                <Link
                  href="/profile"
                  aria-label="Profile"
                  title="Profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C9C2B6] bg-[#FAF8F5] text-[#1B365D] transition-colors hover:bg-[#EAE7E2] hover:text-[#122642] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]"
                >
                  <UserRound aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
