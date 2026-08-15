import { Capacitor } from '@capacitor/core'
import { Filesystem, Directory } from '@capacitor/filesystem'
import * as pdfjsLib from 'pdfjs-dist'
import type { AppFile } from './types'

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString()

export async function fileFromUri(uri: string, name: string, mimeType: string): Promise<AppFile> {
  if (Capacitor.isNativePlatform()) {
    const result = await Filesystem.readFile({ path: uri })
    const binary = atob(result.data as string)
    const array = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) {
      array[i] = binary.charCodeAt(i)
    }
    const blob = new Blob([array], { type: mimeType })
    return { blob, name, type: mimeType }
  }
  const response = await fetch(uri)
  const blob = await response.blob()
  return { blob, name, type: mimeType }
}

export async function fileToImageData(
  file: AppFile,
): Promise<{ imageData: ImageData; previewUrl: string }> {
  const { blob, type } = file

  if (type === 'application/pdf') {
    return processPdf(blob)
  }

  return processImage(blob)
}

async function processImage(blob: Blob): Promise<{ imageData: ImageData; previewUrl: string }> {
  const previewUrl = URL.createObjectURL(blob)
  const img = await blobToImage(blob)
  const imageData = imageToImageData(img)
  return { imageData, previewUrl }
}

async function processPdf(blob: Blob): Promise<{ imageData: ImageData; previewUrl: string }> {
  const arrayBuffer = await blob.arrayBuffer()
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
  const page = await pdf.getPage(1)
  const viewport = page.getViewport({ scale: 2 })
  const canvas = document.createElement('canvas')
  canvas.width = viewport.width
  canvas.height = viewport.height
  const ctx = canvas.getContext('2d')!
  await page.render({ canvas, canvasContext: ctx, viewport }).promise
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const previewUrl = canvas.toDataURL('image/png')
  return { imageData, previewUrl }
}

function blobToImage(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = URL.createObjectURL(blob)
  })
}

function imageToImageData(img: HTMLImageElement): ImageData {
  const canvas = document.createElement('canvas')
  canvas.width = img.naturalWidth
  canvas.height = img.naturalHeight
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(img, 0, 0)
  return ctx.getImageData(0, 0, canvas.width, canvas.height)
}

