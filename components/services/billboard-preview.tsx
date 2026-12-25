'use client'

import { Moon, RotateCcw, Sun, Upload } from 'lucide-react'
import { type ChangeEvent, useEffect, useLayoutEffect, useRef, useState } from 'react'

/**
 * Natural dimensions and exact blank LED screen quad corners (measured directly
 * from billboard-day.jpg and billboard-night.jpg, expanded ~1-2px into the black
 * bezel so no white edge sliver peeks through).
 */
const IMAGE_W = 2000
const IMAGE_H = 1117

const SCREEN_CORNERS: ReadonlyArray<[number, number]> = [
  [1153, 226], // Top-Left
  [1899, 200], // Top-Right
  [1893, 540], // Bottom-Right
  [1145, 536], // Bottom-Left
]

const SRC_W = 746
const SRC_H = 314

function solve8x8(A: number[][], b: number[]): number[] {
  const n = 8
  const M = A.map((row, i) => [...row, b[i]])

  for (let col = 0; col < n; col++) {
    let pivot = col
    for (let row = col + 1; row < n; row++) {
      if (Math.abs(M[row][col]) > Math.abs(M[pivot][col])) {
        pivot = row
      }
    }
    ;[M[col], M[pivot]] = [M[pivot], M[col]]

    const div = M[col][col]
    if (Math.abs(div) < 1e-12) continue
    for (let j = col; j <= n; j++) {
      M[col][j] /= div
    }
    for (let row = 0; row < n; row++) {
      if (row === col) continue
      const factor = M[row][col]
      for (let j = col; j <= n; j++) {
        M[row][j] -= factor * M[col][j]
      }
    }
  }

  return M.map((row) => row[n])
}

function computeMatrix3d(renderW: number, renderH: number): string {
  const scaleX = renderW / IMAGE_W
  const scaleY = renderH / IMAGE_H

  const src: [number, number][] = [
    [0, 0],
    [SRC_W, 0],
    [SRC_W, SRC_H],
    [0, SRC_H],
  ]
  const dst: [number, number][] = SCREEN_CORNERS.map(([x, y]) => [x * scaleX, y * scaleY])

  const A: number[][] = []
  const b: number[] = []

  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i]
    const [u, v] = dst[i]
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y])
    b.push(u)
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y])
    b.push(v)
  }

  const [h0, h1, h2, h3, h4, h5, h6, h7] = solve8x8(A, b)

  const m = [
    h0, h3, 0, h6,
    h1, h4, 0, h7,
    0,  0,  1, 0,
    h2, h5, 0, 1,
  ]

  return `matrix3d(${m.join(',')})`
}

export function BillboardPreview() {
  const [mode, setMode] = useState<'day' | 'night'>('night')
  const [fit, setFit] = useState<'cover' | 'contain'>('cover')
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [matrix, setMatrix] = useState<string>('none')

  const containerRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  useLayoutEffect(() => {
    const el = containerRef.current
    if (!el) return

    const update = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        setMatrix(computeMatrix3d(rect.width, rect.height))
      }
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file || !file.type.startsWith('image/')) return
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(URL.createObjectURL(file))
    setFileName(file.name)
  }

  const resetPreview = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(null)
    setFileName(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <figure className="border border-brand-ink/15 bg-muted/40 p-3.5 sm:p-5">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex border border-brand-ink/15 bg-background">
            <button
              type="button"
              onClick={() => setMode('day')}
              aria-pressed={mode === 'day'}
              className={`inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-ink ${
                mode === 'day'
                  ? 'bg-brand-ink text-white'
                  : 'text-brand-ink/70 hover:text-brand-ink'
              }`}
            >
              <Sun className="size-3.5" aria-hidden="true" />
              <span>Day</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('night')}
              aria-pressed={mode === 'night'}
              className={`inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-ink ${
                mode === 'night'
                  ? 'bg-brand-red text-white'
                  : 'text-brand-ink/70 hover:text-brand-ink'
              }`}
            >
              <Moon className="size-3.5" aria-hidden="true" />
              <span>Night</span>
            </button>
          </div>

          {previewUrl && (
            <div className="inline-flex border border-brand-ink/15 bg-background">
              <button
                type="button"
                onClick={() => setFit('cover')}
                aria-pressed={fit === 'cover'}
                className={`cursor-pointer px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-ink ${
                  fit === 'cover'
                    ? 'bg-brand-ink text-white'
                    : 'text-brand-ink/70 hover:text-brand-ink'
                }`}
              >
                Fill
              </button>
              <button
                type="button"
                onClick={() => setFit('contain')}
                aria-pressed={fit === 'contain'}
                className={`cursor-pointer px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-ink ${
                  fit === 'contain'
                    ? 'bg-brand-ink text-white'
                    : 'text-brand-ink/70 hover:text-brand-ink'
                }`}
              >
                Fit
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="sr-only"
            id="billboard-artwork-upload"
          />
          <label
            htmlFor="billboard-artwork-upload"
            className="inline-flex cursor-pointer items-center gap-1.5 border border-brand-ink bg-background px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-brand-ink transition-colors hover:bg-brand-ink hover:text-white"
          >
            <Upload className="size-3.5" aria-hidden="true" />
            <span>{previewUrl ? 'Change Artwork' : 'Upload Artwork'}</span>
          </label>
          {previewUrl && (
            <button
              type="button"
              onClick={resetPreview}
              aria-label="Reset billboard preview"
              className="inline-flex size-8 cursor-pointer items-center justify-center border border-brand-ink/20 bg-background text-brand-ink transition-colors hover:border-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative aspect-[2000/1117] w-full overflow-hidden border border-brand-ink bg-brand-ink"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={mode === 'night' ? '/images/billboard-night.jpg' : '/images/billboard-day.jpg'}
          alt={
            mode === 'night'
              ? 'Lagos outdoor digital billboard at night near Military Hospital, Ikoyi'
              : 'Lagos outdoor digital billboard during the day near Military Hospital, Ikoyi'
          }
          className="block size-full select-none object-cover"
          draggable={false}
        />

        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: `${SRC_W}px`,
            height: `${SRC_H}px`,
            transformOrigin: '0 0',
            transform: matrix,
            visibility: matrix === 'none' ? 'hidden' : 'visible',
          }}
          className="pointer-events-none overflow-hidden bg-brand-ink"
        >
          {previewUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={previewUrl}
              alt={`Uploaded billboard creative: ${fileName ?? 'Artwork'}`}
              className={`block size-full transition-[filter] duration-200 ${
                fit === 'contain' ? 'bg-brand-ink object-contain' : 'object-cover'
              } ${
                mode === 'night'
                  ? 'brightness-[1.03] contrast-[1.05]'
                  : 'brightness-[0.96] contrast-[1.03]'
              }`}
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center bg-brand-ink px-12 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-heph-white.png"
                alt="Heph Ads Media"
                className="h-24 w-auto object-contain"
              />
              <p className="mt-5 text-3xl font-extrabold uppercase tracking-[0.06em] text-white">
                Think Ads! Think Heph Ads Media!
              </p>
              <span aria-hidden="true" className="mt-5 h-1.5 w-24 bg-brand-red" />
              <p className="mt-4 text-lg font-medium uppercase tracking-wider text-white/80">
                Your Campaign Could Be Here
              </p>
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              boxShadow:
                mode === 'night'
                  ? 'inset 0 0 26px rgba(0, 0, 0, 0.28)'
                  : 'inset 0 0 18px rgba(0, 0, 0, 0.18)',
            }}
          />
        </div>
      </div>

      <figcaption className="mt-3 flex items-start gap-2.5 text-xs leading-relaxed text-brand-ink/70">
        <span aria-hidden="true" className="hexagon mt-1 size-2 shrink-0 bg-brand-red" />
        <span>
          {fileName
            ? `Showing "${fileName}" perspective-fitted on the Lagos billboard screen. Processed locally in your browser.`
            : 'Upload any image to see it perspective-fitted live inside the blank billboard screen in both Day and Night views.'}
        </span>
      </figcaption>
    </figure>
  )
}

