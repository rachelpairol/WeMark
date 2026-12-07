import crypto from "node:crypto"
import Stripe from "stripe"

// The admin password can be changed from the panel. With no database, its scrypt
// hash lives in the metadata of one private Stripe customer used only for settings.
// Until a password is set there, ADMIN_PASSWORD from the environment is used.

// Local dev uses the same (live) Stripe account as production, so it keeps its own
// settings record: changing the password locally never touches the live site's.
const SETTINGS_EMAIL =
  process.env.NODE_ENV === "production"
    ? "admin-settings@wemark.invalid"
    : "admin-settings-dev@wemark.invalid"
export const OWNER_EMAIL = "we.mark026@gmail.com"
export const RESET_LINK_MINUTES = 15
const RESET_EMAIL_COOLDOWN_MS = 2 * 60 * 1000

function stripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY!)
}

async function getSettings(): Promise<Stripe.Customer | null> {
  const list = await stripe().customers.list({ email: SETTINGS_EMAIL, limit: 1 })
  return list.data[0] ?? null
}

async function updateSettings(metadata: Record<string, string>) {
  const existing = await getSettings()
  if (existing) {
    await stripe().customers.update(existing.id, { metadata })
  } else {
    await stripe().customers.create({
      email: SETTINGS_EMAIL,
      name: "WeMark admin settings (do not delete)",
      description: "Stores the admin panel password hash. Not a real customer.",
      metadata,
    })
  }
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16)
  const hash = crypto.scryptSync(password, salt, 64)
  return `scrypt:${salt.toString("hex")}:${hash.toString("hex")}`
}

function safeEqual(a: Buffer, b: Buffer) {
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

export async function verifyAdminPassword(password: string): Promise<boolean> {
  if (!password) return false
  const stored = (await getSettings())?.metadata.admin_password_hash
  if (stored) {
    const [, saltHex, hashHex] = stored.split(":")
    const hash = crypto.scryptSync(password, Buffer.from(saltHex, "hex"), 64)
    return safeEqual(hash, Buffer.from(hashHex, "hex"))
  }
  const envPassword = process.env.ADMIN_PASSWORD
  return Boolean(envPassword) && safeEqual(Buffer.from(password), Buffer.from(envPassword!))
}

export async function setAdminPassword(password: string) {
  await updateSettings({
    admin_password_hash: hashPassword(password),
    password_changed_at: String(Date.now()),
  })
}

// ── Recovery links ──────────────────────────────────────────────────────────
// Signed with ADMIN_TOKEN and tied to the current password version, so a link
// stops working once it expires or once the password is changed.

async function passwordVersion(): Promise<string> {
  return (await getSettings())?.metadata.password_changed_at || "env"
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", process.env.ADMIN_TOKEN!).update(payload).digest("base64url")
}

export async function createResetToken(): Promise<string> {
  const exp = Date.now() + RESET_LINK_MINUTES * 60 * 1000
  const payload = `${exp}.${await passwordVersion()}`
  return `${exp}.${sign(payload)}`
}

export async function verifyResetToken(token: string): Promise<boolean> {
  const [expStr, signature] = token.split(".")
  const exp = Number(expStr)
  if (!exp || !signature || Date.now() > exp) return false
  const expected = sign(`${exp}.${await passwordVersion()}`)
  return safeEqual(Buffer.from(signature), Buffer.from(expected))
}

/** Returns false if a recovery email was sent less than 2 minutes ago. */
export async function claimResetEmailSlot(): Promise<boolean> {
  const settings = await getSettings()
  const last = Number(settings?.metadata.last_reset_email_at) || 0
  if (Date.now() - last < RESET_EMAIL_COOLDOWN_MS) return false
  await updateSettings({ last_reset_email_at: String(Date.now()) })
  return true
}
