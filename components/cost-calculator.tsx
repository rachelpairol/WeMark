"use client"

import { useState, useMemo, useEffect, Fragment } from "react"
import { Plus, Trash2, Copy, RefreshCw, Check, Divide, Save, FolderOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useI18n } from "@/lib/i18n"

interface Material {
  id: string
  name: string
  unit: string
  quantity: number
  unitCost: number
  // bulk helper
  showBulk?: boolean
  bulkPrice?: number
  bulkQty?: number
}

interface FormState {
  productName: string
  category: string
  laborTime: number
  hourlyLaborRate: number
  overheadPercent: number
  marginPercent: number
}

interface SavedProduct {
  id: string
  savedAt: string
  form: FormState
  materials: Material[]
}

interface StoredState {
  currentId: string | null
  form: FormState
  materials: Material[]
  saved: SavedProduct[]
}

const CATEGORIES: { id: string; en: string; es: string }[] = [
  { id: "shadow-box", en: "Shadow Box", es: "Cuadro / Shadow Box" },
  { id: "cards", en: "Cards & Invitations", es: "Tarjetas e Invitaciones" },
  { id: "event-favors", en: "Event Favors", es: "Recuerditos para Eventos" },
  { id: "gift-boxes", en: "Boxes & Envelopes", es: "Cajas y Sobres" },
  { id: "surprise-gifts", en: "Surprise Gifts", es: "Regalos Sorpresa" },
  { id: "business-cards", en: "Business Cards", es: "Tarjetas de Presentación" },
  { id: "stickers", en: "Stickers & Labels", es: "Stickers y Etiquetas" },
  { id: "other", en: "Other", es: "Otro" },
]

const defaultMaterials = (es: boolean): Material[] => [
  { id: "1", name: es ? "Cartulina" : "Cardstock Paper", unit: es ? "hoja" : "sheet", quantity: 20, unitCost: 0.14 },
  { id: "2", name: es ? "Papel fotográfico" : "Photo Paper", unit: es ? "hoja" : "sheet", quantity: 1, unitCost: 0.28 },
  { id: "3", name: es ? "Barra de pegamento" : "Glue Stick", unit: es ? "barra" : "stick", quantity: 3, unitCost: 0.08 },
  { id: "4", name: es ? "Tinta de impresora" : "Printer Ink", unit: "ml", quantity: 1, unitCost: 0.07 },
  { id: "5", name: es ? "Caja de regalo" : "Gift Box", unit: es ? "unidad" : "unit", quantity: 1, unitCost: 6.0 },
]

const INITIAL_FORM: FormState = {
  productName: "",
  category: "shadow-box",
  laborTime: 60,
  hourlyLaborRate: 18,
  overheadPercent: 10,
  marginPercent: 50,
}

const fmt = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 })

const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`

/** Old saves stored the English label; map it to the new category id. */
const normalizeCategory = (value: string) =>
  CATEGORIES.find((c) => c.id === value || c.en === value)?.id ?? "other"

export function CostCalculator({ storageKey = "wemark-calculator" }: { storageKey?: string }) {
  const { locale } = useI18n()
  const es = locale === "es"

  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [materials, setMaterials] = useState<Material[]>(() => defaultMaterials(false))
  const [saved, setSaved] = useState<SavedProduct[]>([])
  const [currentId, setCurrentId] = useState<string | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [copied, setCopied] = useState(false)
  const [justSaved, setJustSaved] = useState(false)

  // ── Persistence (this browser only) ─────────────────────────────────────────
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      if (raw) {
        const data = JSON.parse(raw) as Partial<StoredState>
        if (data.form) setForm({ ...INITIAL_FORM, ...data.form, category: normalizeCategory(data.form.category ?? "") })
        if (Array.isArray(data.materials)) setMaterials(data.materials)
        if (Array.isArray(data.saved)) setSaved(data.saved)
        setCurrentId(data.currentId ?? null)
      } else {
        setMaterials(defaultMaterials(localStorage.getItem("wemark-locale") === "es"))
      }
    } catch {
      // Corrupt storage: start fresh.
    }
    setLoaded(true)
  }, [storageKey])

  useEffect(() => {
    if (!loaded) return
    const data: StoredState = { currentId, form, materials, saved }
    try {
      localStorage.setItem(storageKey, JSON.stringify(data))
    } catch {
      // Storage full or blocked: the calculator still works, it just won't remember.
    }
  }, [loaded, storageKey, currentId, form, materials, saved])

  const set = <K extends keyof FormState>(key: K, val: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: val }))

  // ── Calculations ────────────────────────────────────────────────────────────
  const calc = useMemo(() => {
    const totalMaterialsCost = materials.reduce((s, m) => s + m.quantity * m.unitCost, 0)
    const laborCost = (form.laborTime / 60) * form.hourlyLaborRate
    const overheadCost = (totalMaterialsCost + laborCost) * (form.overheadPercent / 100)
    const totalCost = totalMaterialsCost + laborCost + overheadCost
    const suggestedPrice = form.marginPercent < 100 ? totalCost / (1 - form.marginPercent / 100) : 0
    const profit = suggestedPrice - totalCost
    return { totalMaterialsCost, laborCost, overheadCost, totalCost, suggestedPrice, profit }
  }, [materials, form])

  // ── Material helpers ─────────────────────────────────────────────────────────
  const addMaterial = () =>
    setMaterials((prev) => [...prev, { id: newId(), name: "", unit: es ? "unidad" : "unit", quantity: 1, unitCost: 0 }])

  const removeMaterial = (id: string) => setMaterials((prev) => prev.filter((m) => m.id !== id))

  const updateMaterial = (id: string, key: keyof Material, val: string | number | boolean) =>
    setMaterials((prev) => prev.map((m) => (m.id === id ? { ...m, [key]: val } : m)))

  const bulkToggle = (m: Material) => (
    <button
      title={es ? "Calcular desde el precio del paquete" : "Calculate from bulk purchase"}
      aria-label={es ? "Calcular desde el precio del paquete" : "Calculate from bulk purchase"}
      onClick={() => updateMaterial(m.id, "showBulk", !m.showBulk)}
      className={`shrink-0 h-8 w-8 flex items-center justify-center rounded-md border transition-colors ${
        m.showBulk
          ? "border-primary bg-primary/10 text-primary"
          : "border-border text-muted-foreground hover:border-primary/40 hover:text-primary"
      }`}
    >
      <Divide className="h-3.5 w-3.5" />
    </button>
  )

  const bulkHelper = (m: Material) => (
    <div className="flex items-end gap-3 flex-wrap">
      <div className="flex items-center gap-2 text-xs text-primary font-medium">
        <Divide className="h-3.5 w-3.5" />
        {es ? "Precio por paquete" : "Bulk calculator"}
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <div>
          <p className="text-xs text-muted-foreground mb-1">{es ? "Precio del paquete ($)" : "Pack price ($)"}</p>
          <div className="relative">
            <span className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">$</span>
            <Input
              type="number"
              min={0}
              step={0.01}
              value={m.bulkPrice ?? ""}
              placeholder={es ? "ej. 5.00" : "e.g. 5.00"}
              onChange={(e) => updateMaterial(m.id, "bulkPrice", Number(e.target.value))}
              className="h-7 text-xs w-28 pl-5"
            />
          </div>
        </div>
        <span className="text-muted-foreground text-sm mb-0.5">÷</span>
        <div>
          <p className="text-xs text-muted-foreground mb-1">{es ? "Unidades en el paquete" : "Total units in pack"}</p>
          <Input
            type="number"
            min={1}
            step={1}
            value={m.bulkQty ?? ""}
            placeholder={es ? "ej. 120" : "e.g. 120"}
            onChange={(e) => updateMaterial(m.id, "bulkQty", Number(e.target.value))}
            className="h-7 text-xs w-28"
          />
        </div>
        <span className="text-muted-foreground text-sm mb-0.5">=</span>
        <div>
          <p className="text-xs text-muted-foreground mb-1">{es ? "Costo c/u" : "Unit cost"}</p>
          <p className="h-7 flex items-center text-sm font-bold text-primary">
            {m.bulkPrice && m.bulkQty ? `$${(m.bulkPrice / m.bulkQty).toFixed(4)}` : "—"}
          </p>
        </div>
        <Button
          size="sm"
          className="h-7 text-xs mb-0.5"
          disabled={!m.bulkPrice || !m.bulkQty}
          onClick={() => {
            if (m.bulkPrice && m.bulkQty) {
              updateMaterial(m.id, "unitCost", Number((m.bulkPrice / m.bulkQty).toFixed(4)))
              updateMaterial(m.id, "showBulk", false)
            }
          }}
        >
          {es ? "Usar" : "Apply"}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground w-full">
        {es
          ? "ej. Rollo de cinta: $5.00 ÷ 120 yardas = $0.0417 por yarda"
          : "e.g. Ribbon roll: $5.00 pack price ÷ 120 yards = $0.0417 per yard"}
      </p>
    </div>
  )

  const categoryLabel = (id: string) => {
    const c = CATEGORIES.find((cat) => cat.id === id)
    return c ? (es ? c.es : c.en) : id
  }

  // ── Saved products ──────────────────────────────────────────────────────────
  const saveProduct = () => {
    const id = currentId ?? newId()
    const entry: SavedProduct = {
      id,
      savedAt: new Date().toISOString(),
      form,
      materials: materials.map(({ showBulk: _showBulk, ...m }) => m),
    }
    setSaved((prev) => [entry, ...prev.filter((p) => p.id !== id)])
    setCurrentId(id)
    setJustSaved(true)
    setTimeout(() => setJustSaved(false), 2000)
  }

  const openProduct = (p: SavedProduct) => {
    setForm({ ...INITIAL_FORM, ...p.form, category: normalizeCategory(p.form.category) })
    setMaterials(p.materials)
    setCurrentId(p.id)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const deleteProduct = (p: SavedProduct) => {
    const name = p.form.productName || (es ? "este producto" : "this product")
    if (!window.confirm(es ? `¿Borrar "${name}" de tus productos guardados?` : `Delete "${name}" from your saved products?`)) return
    setSaved((prev) => prev.filter((x) => x.id !== p.id))
    if (currentId === p.id) setCurrentId(null)
  }

  const newProduct = () => {
    setForm({ ...INITIAL_FORM, hourlyLaborRate: form.hourlyLaborRate, overheadPercent: form.overheadPercent, marginPercent: form.marginPercent })
    setMaterials(defaultMaterials(es))
    setCurrentId(null)
  }

  // ── Copy summary ─────────────────────────────────────────────────────────────
  const copySummary = () => {
    const lines = es
      ? [
          `Resumen de costos`,
          `=================`,
          `Producto : ${form.productName || "—"}`,
          `Categoría: ${categoryLabel(form.category)}`,
          ``,
          `MATERIALES`,
          ...materials.map((m) => `  ${m.name} (${m.quantity} ${m.unit} × ${fmt(m.unitCost)}) = ${fmt(m.quantity * m.unitCost)}`),
          ``,
          `Materiales      : ${fmt(calc.totalMaterialsCost)}`,
          `Mano de obra    : ${fmt(calc.laborCost)} (${form.laborTime} min a $${form.hourlyLaborRate}/h)`,
          `Gastos fijos (${form.overheadPercent}%) : ${fmt(calc.overheadCost)}`,
          `─────────────────────`,
          `Costo total     : ${fmt(calc.totalCost)}`,
          `Precio sugerido : ${fmt(calc.suggestedPrice)} (${form.marginPercent}% de margen)`,
          `Ganancia        : ${fmt(calc.profit)}`,
        ]
      : [
          `Cost Summary`,
          `============`,
          `Product : ${form.productName || "—"}`,
          `Category: ${categoryLabel(form.category)}`,
          ``,
          `MATERIALS`,
          ...materials.map((m) => `  ${m.name} (${m.quantity} ${m.unit} × ${fmt(m.unitCost)}) = ${fmt(m.quantity * m.unitCost)}`),
          ``,
          `Materials Cost : ${fmt(calc.totalMaterialsCost)}`,
          `Labor Cost     : ${fmt(calc.laborCost)} (${form.laborTime} min @ $${form.hourlyLaborRate}/hr)`,
          `Overhead (${form.overheadPercent}%) : ${fmt(calc.overheadCost)}`,
          `─────────────────────`,
          `Total Cost     : ${fmt(calc.totalCost)}`,
          `Suggested Price: ${fmt(calc.suggestedPrice)} (${form.marginPercent}% margin)`,
          `Profit         : ${fmt(calc.profit)}`,
        ]
    navigator.clipboard.writeText(lines.join("\n"))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const clearCalculator = () => {
    setForm(INITIAL_FORM)
    setMaterials(defaultMaterials(es))
    setCurrentId(null)
  }

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ── LEFT: inputs ─────────────────────────────────────────────── */}
        <div className="lg:col-span-2 space-y-6">
          {/* Product info */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
              {es ? "Tu producto" : "Product Information"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="productName">{es ? "Nombre del producto" : "Product Name"}</Label>
                <Input
                  id="productName"
                  placeholder={es ? "ej. Cuadro para mamá" : "e.g. MOM Shadow Box"}
                  value={form.productName}
                  onChange={(e) => set("productName", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="category">{es ? "Categoría" : "Category"}</Label>
                <select
                  id="category"
                  value={form.category}
                  onChange={(e) => set("category", e.target.value)}
                  className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {es ? c.es : c.en}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Labor & rates */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
              {es ? "Tiempo y ganancia" : "Labor & Rates"}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="laborTime">{es ? "Tiempo (min)" : "Labor Time (min)"}</Label>
                <Input
                  id="laborTime"
                  type="number"
                  min={0}
                  value={form.laborTime}
                  onChange={(e) => set("laborTime", Number(e.target.value))}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="hourlyRate">{es ? "Pago por hora ($)" : "Hourly Rate ($)"}</Label>
                <Input
                  id="hourlyRate"
                  type="number"
                  min={0}
                  step={0.5}
                  value={form.hourlyLaborRate}
                  onChange={(e) => set("hourlyLaborRate", Number(e.target.value))}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="overhead">{es ? "Gastos fijos (%)" : "Overhead (%)"}</Label>
                <Input
                  id="overhead"
                  type="number"
                  min={0}
                  max={100}
                  value={form.overheadPercent}
                  onChange={(e) => set("overheadPercent", Number(e.target.value))}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="margin">{es ? "Margen (%)" : "Margin (%)"}</Label>
                <Input
                  id="margin"
                  type="number"
                  min={0}
                  max={99}
                  value={form.marginPercent}
                  onChange={(e) => set("marginPercent", Number(e.target.value))}
                  className="mt-1"
                />
              </div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
              {es
                ? "Gastos fijos: luz, desgaste de la impresora y la Cricut, empaques, envíos de materiales. Margen: qué parte del precio final es ganancia (50% = el precio es el doble del costo)."
                : "Overhead covers electricity, printer and Cricut wear, packaging and supply shipping. Margin is the share of the final price that is profit (50% = price is twice the cost)."}
            </p>
          </div>

          {/* Materials */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl font-semibold text-foreground">{es ? "Materiales" : "Materials"}</h2>
              <Button
                size="sm"
                variant="outline"
                onClick={addMaterial}
                className="gap-1.5 border-primary/30 hover:bg-primary/10 hover:text-primary"
              >
                <Plus className="h-4 w-4" />
                {es ? "Agregar" : "Add Material"}
              </Button>
            </div>

            {/* Phones: one card per material */}
            <div className="space-y-3 sm:hidden">
              {materials.map((m) => (
                <div key={m.id} className="rounded-xl border border-border p-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <Input
                      value={m.name}
                      onChange={(e) => updateMaterial(m.id, "name", e.target.value)}
                      placeholder={es ? "Nombre del material" : "Material name"}
                      aria-label={es ? "Material" : "Material"}
                      className="h-9 text-sm"
                    />
                    <button
                      onClick={() => removeMaterial(m.id)}
                      aria-label={es ? "Quitar material" : "Remove material"}
                      className="shrink-0 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-1">{es ? "Cant." : "Qty"}</p>
                      <Input
                        type="number"
                        min={0}
                        step={0.5}
                        value={m.quantity}
                        onChange={(e) => updateMaterial(m.id, "quantity", Number(e.target.value))}
                        className="h-9 text-sm"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-1">{es ? "Unidad" : "Unit"}</p>
                      <Input
                        value={m.unit}
                        onChange={(e) => updateMaterial(m.id, "unit", e.target.value)}
                        className="h-9 text-sm"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-1">{es ? "Costo c/u" : "Unit cost"}</p>
                      <Input
                        type="number"
                        min={0}
                        step={0.01}
                        value={m.unitCost}
                        onChange={(e) => updateMaterial(m.id, "unitCost", Number(e.target.value))}
                        className="h-9 text-sm"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    {bulkToggle(m)}
                    <span className="text-sm font-medium text-foreground">{fmt(m.quantity * m.unitCost)}</span>
                  </div>
                  {m.showBulk && <div className="rounded-lg bg-primary/5 p-2">{bulkHelper(m)}</div>}
                </div>
              ))}
              <div className="flex justify-between border-t-2 border-border pt-3">
                <span className="text-sm font-semibold text-foreground">{es ? "Total en materiales" : "Total Materials Cost"}</span>
                <span className="font-bold text-primary text-base">{fmt(calc.totalMaterialsCost)}</span>
              </div>
            </div>

            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs uppercase tracking-wide text-muted-foreground border-b border-border">
                    <th className="text-left pb-3 pr-3 min-w-[140px]">{es ? "Material" : "Material"}</th>
                    <th className="text-left pb-3 pr-3 w-20">{es ? "Unidad" : "Unit"}</th>
                    <th className="text-right pb-3 pr-3 w-24">{es ? "Cant." : "Qty"}</th>
                    <th className="text-right pb-3 pr-3 w-28">{es ? "Costo c/u" : "Unit Cost"}</th>
                    <th className="text-right pb-3 pr-3 w-28">{es ? "Subtotal" : "Extended"}</th>
                    <th className="w-8"></th>
                  </tr>
                </thead>
                <tbody>
                  {materials.map((m) => (
                    <Fragment key={m.id}>
                      <tr className="group border-t border-border">
                        <td className="py-2 pr-3">
                          <Input
                            value={m.name}
                            onChange={(e) => updateMaterial(m.id, "name", e.target.value)}
                            placeholder={es ? "Nombre del material" : "Material name"}
                            className="h-8 text-sm"
                          />
                        </td>
                        <td className="py-2 pr-3">
                          <Input
                            value={m.unit}
                            onChange={(e) => updateMaterial(m.id, "unit", e.target.value)}
                            placeholder={es ? "unidad" : "unit"}
                            className="h-8 text-sm"
                          />
                        </td>
                        <td className="py-2 pr-3">
                          <Input
                            type="number"
                            min={0}
                            step={0.5}
                            value={m.quantity}
                            onChange={(e) => updateMaterial(m.id, "quantity", Number(e.target.value))}
                            className="h-8 text-sm text-right"
                          />
                        </td>
                        <td className="py-2 pr-3">
                          <div className="flex items-center gap-1 min-w-[124px]">
                            <div className="relative flex-1">
                              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">$</span>
                              <Input
                                type="number"
                                min={0}
                                step={0.01}
                                value={m.unitCost}
                                onChange={(e) => updateMaterial(m.id, "unitCost", Number(e.target.value))}
                                className="h-8 text-sm text-right pl-5"
                              />
                            </div>
                            {bulkToggle(m)}
                          </div>
                        </td>
                        <td className="py-2 pr-3 text-right font-medium text-foreground">{fmt(m.quantity * m.unitCost)}</td>
                        <td className="py-2">
                          <button
                            onClick={() => removeMaterial(m.id)}
                            aria-label={es ? "Quitar material" : "Remove material"}
                            className="transition-opacity text-muted-foreground hover:text-destructive sm:opacity-0 sm:group-hover:opacity-100"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>

                      {/* Bulk price helper row */}
                      {m.showBulk && (
                        <tr className="bg-primary/5">
                          <td colSpan={6} className="px-2 pb-3 pt-1">
                            {bulkHelper(m)}
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-border">
                    <td colSpan={4} className="pt-3 text-sm font-semibold text-foreground">
                      {es ? "Total en materiales" : "Total Materials Cost"}
                    </td>
                    <td className="pt-3 text-right font-bold text-primary text-base">{fmt(calc.totalMaterialsCost)}</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Saved products */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-serif text-xl font-semibold text-foreground">
                {es ? "Mis productos guardados" : "My saved products"}
              </h2>
              <Button size="sm" variant="ghost" onClick={newProduct} className="gap-1.5 hover:text-primary">
                <Plus className="h-4 w-4" />
                {es ? "Nuevo" : "New"}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              {es
                ? "Se guardan solo en este navegador, nadie más los ve."
                : "Saved only in this browser — nobody else can see them."}
            </p>
            {saved.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                {es ? "Todavía no has guardado ningún producto." : "You haven't saved any products yet."}
              </p>
            ) : (
              <ul className="divide-y divide-border">
                {saved.map((p) => {
                  const total = p.materials.reduce((s, m) => s + m.quantity * m.unitCost, 0)
                  const labor = (p.form.laborTime / 60) * p.form.hourlyLaborRate
                  const cost = (total + labor) * (1 + p.form.overheadPercent / 100)
                  const price = p.form.marginPercent < 100 ? cost / (1 - p.form.marginPercent / 100) : 0
                  return (
                    <li key={p.id} className="flex items-center gap-3 py-3">
                      <div className="min-w-0 flex-1">
                        <p className={`truncate text-sm font-medium ${p.id === currentId ? "text-primary" : "text-foreground"}`}>
                          {p.form.productName || (es ? "Sin nombre" : "Untitled")}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {categoryLabel(normalizeCategory(p.form.category))} · {fmt(price)}
                        </p>
                      </div>
                      <Button size="sm" variant="outline" onClick={() => openProduct(p)} className="gap-1.5">
                        <FolderOpen className="h-3.5 w-3.5" />
                        {es ? "Abrir" : "Open"}
                      </Button>
                      <button
                        onClick={() => deleteProduct(p)}
                        aria-label={es ? "Borrar" : "Delete"}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>

        {/* ── RIGHT: summary ───────────────────────────────────────────── */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            {/* Cost breakdown */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h2 className="font-serif text-xl font-semibold text-foreground mb-5">{es ? "Costos" : "Cost Summary"}</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{es ? "Materiales" : "Materials"}</span>
                  <span className="font-medium">{fmt(calc.totalMaterialsCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {es ? "Mano de obra" : "Labor"}
                    <span className="text-xs ml-1 text-muted-foreground/70">
                      ({form.laborTime}m @ ${form.hourlyLaborRate}/{es ? "h" : "hr"})
                    </span>
                  </span>
                  <span className="font-medium">{fmt(calc.laborCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {es ? "Gastos fijos" : "Overhead"} ({form.overheadPercent}%)
                  </span>
                  <span className="font-medium">{fmt(calc.overheadCost)}</span>
                </div>

                <div className="border-t border-border pt-3 flex justify-between">
                  <span className="font-semibold text-foreground">{es ? "Costo total" : "Total Cost"}</span>
                  <span className="font-bold text-foreground text-base">{fmt(calc.totalCost)}</span>
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-6 shadow-sm">
              <h2 className="font-serif text-xl font-semibold text-foreground mb-5">{es ? "Precio" : "Pricing"}</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{es ? "Margen" : "Margin"}</span>
                  <span className="font-medium">{form.marginPercent}%</span>
                </div>
                <div className="flex justify-between items-center border-t border-primary/20 pt-3">
                  <span className="font-semibold text-foreground">{es ? "Precio sugerido" : "Suggested Price"}</span>
                  <span className="font-serif text-2xl font-bold text-primary">{fmt(calc.suggestedPrice)}</span>
                </div>
                <div className="flex justify-between items-center bg-green-50 dark:bg-green-950/20 rounded-lg px-3 py-2">
                  <span className="text-green-700 dark:text-green-400 font-medium">{es ? "Ganancia" : "Profit"}</span>
                  <span className="text-green-700 dark:text-green-400 font-bold">{fmt(calc.profit)}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2">
              <Button onClick={saveProduct} className="w-full gap-2">
                {justSaved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                {justSaved
                  ? es ? "¡Guardado!" : "Saved!"
                  : currentId
                    ? es ? "Guardar cambios" : "Save changes"
                    : es ? "Guardar producto" : "Save product"}
              </Button>
              <Button
                onClick={copySummary}
                variant="outline"
                className="w-full gap-2 border-primary/30 hover:bg-primary/10 hover:text-primary"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? (es ? "¡Copiado!" : "Copied!") : es ? "Copiar resumen" : "Copy Summary"}
              </Button>
              <Button onClick={clearCalculator} variant="ghost" className="w-full gap-2 text-muted-foreground hover:text-destructive">
                <RefreshCw className="h-4 w-4" />
                {es ? "Empezar de cero" : "Clear Calculator"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
