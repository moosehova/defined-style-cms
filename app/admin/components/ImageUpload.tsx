'use client'
import { useState, useRef, DragEvent, ChangeEvent } from 'react'

interface Props {
  value: string
  onChange: (url: string) => void
  label?: string
}

export default function ImageUpload({ value, onChange, label = 'Image' }: Props) {
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const upload = async (file: File) => {
    setUploading(true); setUploadError('')
    const fd = new FormData()
    fd.append('file', file)
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: fd })
      const data = await res.json()
      if (!res.ok) { setUploadError(data.error || 'Upload failed'); return }
      onChange(data.url)
    } catch {
      setUploadError('Upload failed — check your connection')
    } finally {
      setUploading(false)
    }
  }

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) upload(file)
  }
  const onDrop = (e: DragEvent) => {
    e.preventDefault(); setDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) upload(file)
  }

  return (
    <div className="flex flex-col gap-space-xs">
      <label className="font-label-md text-label-md font-semibold text-on-surface">{label}</label>

      {/* Preview */}
      {value && (
        <div className="relative w-full h-40 rounded-xl overflow-hidden bg-surface-container mb-1 group">
          <img src={value} alt="Preview" className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
            title="Remove image"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      )}

      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={`relative flex flex-col items-center justify-center gap-2 w-full py-6 rounded-xl border-2 border-dashed cursor-pointer transition-colors
          ${dragging ? 'border-primary bg-primary/5' : 'border-outline hover:border-primary/60 hover:bg-surface-container'}`}
      >
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onFileChange} />
        {uploading ? (
          <>
            <span className="material-symbols-outlined text-[32px] text-primary animate-spin">progress_activity</span>
            <span className="text-body-sm text-on-surface-variant">Uploading…</span>
          </>
        ) : (
          <>
            <span className="material-symbols-outlined text-[32px] text-outline">cloud_upload</span>
            <span className="text-body-sm text-on-surface-variant text-center">
              <span className="text-primary font-semibold">Click to upload</span> or drag & drop<br />
              <span className="text-xs">JPEG, PNG, WebP, GIF — max 5 MB</span>
            </span>
          </>
        )}
      </div>

      {uploadError && <p className="text-error text-label-sm">{uploadError}</p>}

      {/* URL fallback */}
      <div className="flex items-center gap-2 mt-1">
        <span className="text-label-sm text-outline shrink-0">or paste URL</span>
        <input
          type="url"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="flex-1 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
          placeholder="https://example.com/image.jpg"
        />
      </div>
    </div>
  )
}
