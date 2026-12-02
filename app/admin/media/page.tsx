'use client'
import { useState, useEffect, useRef } from 'react'

interface MediaItem {
  id: number
  filename: string
  url: string
  content_type: string
  size_bytes: number | null
  folder: string
  alt_text: string | null
  created_at: string
}

const FOLDERS = ['general', 'events', 'news', 'team', 'partners', 'backgrounds']

function fmtSize(bytes: number | null) {
  if (!bytes) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / 1048576).toFixed(1)} MB`
}

export default function MediaPage() {
  const [items, setItems] = useState<MediaItem[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const [dragging, setDragging] = useState(false)
  const [folder, setFolder] = useState('general')
  const [filterFolder, setFilterFolder] = useState('all')
  const [copied, setCopied] = useState<number | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const load = () => {
    setLoading(true)
    fetch('/api/media')
      .then(r => r.json())
      .then(d => { setItems(Array.isArray(d) ? d : []); setLoading(false) })
      .catch(() => setLoading(false))
  }
  useEffect(() => { load() }, [])

  const uploadFile = async (file: File) => {
    setUploading(true); setUploadError('')
    const form = new FormData()
    form.append('file', file)
    form.append('folder', folder)
    const res = await fetch('/api/media', { method: 'POST', body: form })
    const json = await res.json()
    setUploading(false)
    if (!res.ok) { setUploadError(json.error || 'Upload failed'); return }
    load()
  }

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return
    uploadFile(files[0])
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this media item? The file URL will stop working.')) return
    await fetch(`/api/media/${id}`, { method: 'DELETE' })
    setItems(prev => prev.filter(i => i.id !== id))
  }

  const copyUrl = (item: MediaItem) => {
    navigator.clipboard.writeText(item.url)
    setCopied(item.id)
    setTimeout(() => setCopied(null), 2000)
  }

  const displayed = filterFolder === 'all' ? items : items.filter(i => i.folder === filterFolder)
  const totalSize = items.reduce((acc, i) => acc + (i.size_bytes || 0), 0)

  return (
    <div className="p-6 lg:p-8 max-w-6xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-display-sm font-display-sm text-on-surface">Media Library</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            {items.length} file{items.length !== 1 ? 's' : ''} · {fmtSize(totalSize)} used · stored on Cloudflare R2
          </p>
        </div>
        <button onClick={() => inputRef.current?.click()}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-on-primary font-semibold text-label-lg hover:bg-primary/90 transition-colors shrink-0">
          <span className="material-symbols-outlined text-[20px]">cloud_upload</span>
          Upload New Media
        </button>
      </div>

      {/* Upload zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => !uploading && inputRef.current?.click()}
        className={`mb-6 rounded-2xl border-2 border-dashed p-8 text-center cursor-pointer transition-all ${dragging ? 'border-primary bg-primary/5' : 'border-outline-variant hover:border-primary/40 hover:bg-surface-container'}`}>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={e => handleFiles(e.target.files)} />
        {uploading ? (
          <div className="flex flex-col items-center gap-3 text-on-surface-variant">
            <span className="material-symbols-outlined animate-spin text-[36px] text-primary">progress_activity</span>
            <p className="text-body-md">Uploading…</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 text-on-surface-variant">
            <span className="material-symbols-outlined text-[36px] text-outline">cloud_upload</span>
            <div>
              <p className="text-body-md font-medium text-on-surface">Drop an image here or click to browse</p>
              <p className="text-label-sm mt-1">JPEG, PNG, WebP, GIF, SVG · max 10 MB</p>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <label className="text-label-sm text-on-surface-variant">Upload to:</label>
              <select value={folder} onChange={e => { e.stopPropagation(); setFolder(e.target.value) }}
                className="px-3 py-1.5 rounded-lg border border-outline bg-surface text-label-sm focus:outline-none focus:ring-2 focus:ring-primary"
                onClick={e => e.stopPropagation()}>
                {FOLDERS.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
          </div>
        )}
        {uploadError && <p className="mt-3 text-error text-body-sm">{uploadError}</p>}
      </div>

      {/* Folder filter */}
      <div className="flex items-center gap-2 p-1 rounded-xl bg-surface-container mb-5 max-w-full overflow-x-auto">
        {(['all', ...FOLDERS] as const).map(f => (
          <button key={f} onClick={() => setFilterFolder(f)}
            className={`px-4 py-1.5 rounded-lg text-label-md whitespace-nowrap transition-colors ${filterFolder === f ? 'bg-surface-container-lowest text-primary shadow-sm font-semibold' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'}`}>
            {f === 'all' ? `All (${items.length})` : `${f} (${items.filter(i => i.folder === f).length})`}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-on-surface-variant text-body-md flex items-center gap-2">
          <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>Loading…
        </div>
      ) : displayed.length === 0 ? (
        <div className="text-center py-16 text-on-surface-variant">
          <span className="material-symbols-outlined text-[48px] mb-3 block">perm_media</span>
          <p className="text-body-lg">No media yet. Upload your first image.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {displayed.map(item => (
            <div key={item.id} className="group relative bg-surface-container rounded-xl overflow-hidden">
              <div className="aspect-square bg-surface-container-high overflow-hidden">
                {item.content_type === 'image/svg+xml' ? (
                  <div className="w-full h-full flex items-center justify-center">
                    <img src={item.url} alt={item.alt_text || item.filename} className="w-3/4 h-3/4 object-contain" />
                  </div>
                ) : (
                  <img src={item.url} alt={item.alt_text || item.filename} className="w-full h-full object-cover" loading="lazy" />
                )}
              </div>
              <div className="p-2">
                <p className="text-label-sm text-on-surface truncate">{item.filename}</p>
                <p className="text-label-sm text-on-surface-variant">{fmtSize(item.size_bytes)} · {item.folder}</p>
              </div>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button onClick={() => copyUrl(item)}
                  className={`p-2 rounded-lg ${copied === item.id ? 'bg-success text-white' : 'bg-white/20 text-white hover:bg-white/30'} transition-colors`}
                  title="Copy URL">
                  <span className="material-symbols-outlined text-[20px]">{copied === item.id ? 'check' : 'content_copy'}</span>
                </button>
                <a href={item.url} target="_blank" rel="noreferrer"
                  className="p-2 rounded-lg bg-white/20 text-white hover:bg-white/30 transition-colors" title="Open in new tab">
                  <span className="material-symbols-outlined text-[20px]">open_in_new</span>
                </a>
                <button onClick={() => handleDelete(item.id)}
                  className="p-2 rounded-lg bg-error/80 text-white hover:bg-error transition-colors" title="Delete">
                  <span className="material-symbols-outlined text-[20px]">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
