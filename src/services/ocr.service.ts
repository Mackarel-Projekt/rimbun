import { Capacitor } from '@capacitor/core'
import { Filesystem, Directory } from '@capacitor/filesystem'
import { TextRecognition } from '@capacitor-mlkit/text-recognition'
import Tesseract from 'tesseract.js'

export async function runOcr(imageData: ImageData): Promise<string> {
  if (Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android') {
    return runMlKitOcr(imageData)
  }
  return runTesseractOcr(imageData)
}

async function runMlKitOcr(imageData: ImageData): Promise<string> {
  const canvas = document.createElement('canvas')
  canvas.width = imageData.width
  canvas.height = imageData.height
  const ctx = canvas.getContext('2d')!
  ctx.putImageData(imageData, 0, 0)

  const blob = await new Promise<Blob>((resolve) =>
    canvas.toBlob(resolve as BlobCallback, 'image/png'),
  )
  const base64 = await blobToBase64(blob)

  const fileName = `ocr-temp-${Date.now()}.png`

  const savedFile = await Filesystem.writeFile({
    path: fileName,
    data: base64,
    directory: Directory.Cache,
  })

  const result = await TextRecognition.processImage({
    path: savedFile.uri,
  })

  await Filesystem.deleteFile({
    path: fileName,
    directory: Directory.Cache,
  })

  return result.text
}

async function runTesseractOcr(imageData: ImageData): Promise<string> {
  const canvas = document.createElement('canvas')
  canvas.width = imageData.width
  canvas.height = imageData.height
  const ctx = canvas.getContext('2d')!
  ctx.putImageData(imageData, 0, 0)
  const dataUrl = canvas.toDataURL('image/png')

  const { data } = await Tesseract.recognize(dataUrl, 'eng+ind', {
    logger: () => {},
  })

  return data.text
}

async function blobToBase64(blob: Blob): Promise<string> {
  const reader = new FileReader()
  return new Promise((resolve, reject) => {
    reader.onloadend = () => {
      const result = reader.result as string
      resolve(result.split(',')[1])
    }
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
}