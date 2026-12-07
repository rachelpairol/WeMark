"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Eye, EyeOff, KeyRound, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function AdminAccountPage() {
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [show, setShow] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const [done, setDone] = useState(false)
  const [fromReset, setFromReset] = useState(false)

  useEffect(() => {
    setFromReset(new URLSearchParams(window.location.search).get("reset") === "1")
  }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setDone(false)
    if (password.length < 8) return setError("La contraseña debe tener al menos 8 caracteres.")
    if (password !== confirm) return setError("Las dos contraseñas no coinciden.")

    setSaving(true)
    const res = await fetch("/api/admin/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    })
    const data = await res.json().catch(() => ({}))
    setSaving(false)
    if (!res.ok) return setError(data.error ?? "No se pudo guardar la contraseña.")
    setDone(true)
    setPassword("")
    setConfirm("")
  }

  return (
    <div className="min-h-screen bg-secondary/20">
      <main className="mx-auto max-w-md px-4 py-10">
        <Link href="/admin" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Volver al panel
        </Link>
        <h1 className="mt-4 font-serif text-3xl font-bold">Cambiar contraseña</h1>

        {fromReset && !done && (
          <p className="mt-4 rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-900">
            Entraste con el link de recuperación. Elige una contraseña nueva para la próxima vez.
          </p>
        )}

        <form onSubmit={submit} className="mt-6 space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="space-y-1.5">
            <Label htmlFor="password">Contraseña nueva</Label>
            <div className="relative">
              <Input
                id="password"
                type={show ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-10"
                required
              />
              <button
                type="button"
                aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
                onClick={() => setShow((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="text-xs text-muted-foreground">Mínimo 8 caracteres.</p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="confirm">Repite la contraseña</Label>
            <Input
              id="confirm"
              type={show ? "text" : "password"}
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </div>

          {error && <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
          {done && (
            <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800">
              ✅ Contraseña guardada. Úsala la próxima vez que entres.
            </p>
          )}

          <Button type="submit" className="w-full gap-2" disabled={saving}>
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
            Guardar contraseña
          </Button>
        </form>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Si la olvidas, en la pantalla de entrada usa «¿Olvidaste tu contraseña?» y te llegará un link a tu Gmail.
        </p>
      </main>
    </div>
  )
}
