import { NextResponse } from "next/server"
import { v2 as cloudinary } from "cloudinary"

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const customerName = (formData.get("customerName") as string)
      .replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s]/g, "")
      .trim()
    const files = formData.getAll("files") as File[]

    if (!files.length) {
      return NextResponse.json({ folderUrl: null })
    }

    const date = new Date().toISOString().split("T")[0]
    const folder = `wemark-orders/${customerName || "cliente"} - ${date}`

    // The checkout sends one file per request; startIndex keeps numbering
    // unique across those requests so files never overwrite each other.
    const startIndex = Math.max(1, parseInt(String(formData.get("startIndex") ?? "1"), 10) || 1)

    const uploadedUrls: string[] = []

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const buffer = Buffer.from(await file.arrayBuffer())
      const base64 = buffer.toString("base64")
      const dataUrl = `data:${file.type || "image/jpeg"};base64,${base64}`

      // Keep the original name (e.g. "tarjeta-frente-…") so the files are
      // identifiable in Cloudinary, not just numbered.
      const baseName = file.name
        .replace(/\.[^.]+$/, "")
        .replace(/[^a-zA-Z0-9_-]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 60)
      const number = String(startIndex + i).padStart(2, "0")

      const result = await cloudinary.uploader.upload(dataUrl, {
        folder,
        public_id: baseName ? `${number}_${baseName}` : `foto_${number}`,
        overwrite: true,
      })

      uploadedUrls.push(result.secure_url)
    }

    const folderUrl = `https://console.cloudinary.com/console/media_library/search?q=${encodeURIComponent(folder)}`

    return NextResponse.json({ folderUrl, photoUrls: uploadedUrls })
  } catch (err) {
    console.error("Cloudinary upload error:", err)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
