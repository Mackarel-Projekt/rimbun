# Receipt Tracker — Project Description

**Stack:** Ionic 8 + React 19 + Capacitor 8 + Vite
**Target:** Web + Android (iOS dropped)
**Package manager:** Bun

## What the app does

A receipt OCR app. User pays with QRIS (or any digital payment), gets a receipt image/PDF in their banking app, shares it to this app. The app OCRs the file, extracts structured data (merchant, total, date, currency), and stores it locally for bookkeeping. Future: sync to a backend API.

## Existing project structure

```
finance-tracker/
├── src/
│   ├── App.tsx             # React root with IonSplitPane + sidemenu routing
│   ├── main.tsx
│   ├── components/
│   │   ├── Menu.tsx        # Sidemenu component
│   │   ├── Menu.css
│   │   ├── ExploreContainer.tsx  # Default placeholder
│   │   └── ExploreContainer.css
│   ├── pages/
│   │   ├── Page.tsx        # Generic page (placeholder)
│   │   └── Page.css
│   ├── theme/
│   │   └── variables.css
│   ├── App.test.tsx
│   └── setupTests.ts
├── android/                # Capacitor Android native project
├── dist/                   # Built web assets
├── capacitor.config.ts     # App ID: io.ionic.starter, webDir: dist
├── ionic.config.json       # type: react-vite
├── ui.md                   # Full UI specification
├── package.json            # React 19, Ionic 8, Capacitor 8
└── vite.config.ts
```

## Screens to build (5 pages)

| Route | Page | Purpose |
|---|---|---|
| `/dashboard` | Dashboard | Home — quick scan button, recent receipts, monthly summary |
| `/scan` | NewScan | Upload/camera/share receive → OCR → preview → edit → save |
| `/receipts` | ReceiptsList | List all receipts with search, sort, filter |
| `/receipts/:id` | ReceiptDetail | Full receipt view with parsed data, image, raw text, edit |
| `/settings` | Settings | Currency, OCR language, export, future API URL |

Full UI mockups for every screen are in `ui.md`.

## Core services to create (`src/services/`)

### 1. `ocr.service.ts`
Dual engine: on Android use `@capacitor-mlkit/text-recognition` (Capacitor 8 plugin), on web fallback to `tesseract.js`. Both output raw text string.

### 2. `file.service.ts`
Handle input normalization. Accept `File | Blob | string (URI)`. Support:
- JPEG/PNG — direct pass-through
- PDF — via `pdfjs-dist` (render first page to canvas → get ImageData)
- HEIC — via `heic2any` (convert to JPEG)

Output: `{ imageData: ImageData, previewUrl: string }`

### 3. `parser.service.ts`
Rule-based regex parser. Takes raw OCR text → extracts `{ merchant, date, total, currency, paymentMethod }`. Target Indonesian receipt patterns (Rp, Total, Tunai, etc.).

### 4. `storage.service.ts`
Abstract repository interface. Implement with IndexedDB via `idb` wrapper.

Interface: `getAll()`, `getById(id)`, `save(receipt)`, `delete(id)`, `search(query)`

Designed to be swapped for HTTP API calls later without changing consumers.

## Receipt data model

```ts
interface Receipt {
  id: string
  date: string        // ISO date
  merchant: string
  total: number
  currency: string    // "IDR"
  paymentMethod?: string
  category?: string
  notes?: string
  rawText: string     // Full OCR output
  imagePath: string   // Local file path or data URL
  source: 'share' | 'camera' | 'file' | 'gallery'
  createdAt: string   // ISO datetime
}
```

## Android Share Intent

Register intent filter in `android/app/src/main/AndroidManifest.xml` for `ACTION_SEND`:
- `image/*` — JPEG, PNG
- `application/pdf` — PDF receipts
- `image/heic` — HEIC from iPhones

Use `capacitor-share-intent` Capacitor plugin to listen for incoming shares. On share received: copy file to app-local storage, navigate to `/scan` with file pre-loaded, auto-trigger OCR pipeline.

## Dependencies to install

```bash
bun add tesseract.js pdfjs-dist heic2any zustand idb
bun add @capacitor-mlkit/text-recognition capacitor-share-intent
```

## Components to build (`src/components/`)

| Component | Used By | Notes |
|---|---|---|
| `ReceiptCard` | Dashboard, ReceiptsList | Thumbnail + merchant + amount + relative date |
| `FileDropzone` | NewScan | Drag-and-drop zone + camera/gallery buttons |
| `OcrProgress` | NewScan | Animated progress bar/steps |
| `ParsedFields` | NewScan, ReceiptDetail | Editable form (merchant, date, total, payment, category, notes) |
| `ImageViewer` | ReceiptDetail | Fullscreen image viewer with pinch-zoom |
| `RawOcrText` | ReceiptDetail | Collapsible `<pre>` block of raw OCR text |
| `SearchBar` | ReceiptsList | Debounced search input |
| `SortFilter` | ReceiptsList | Sort dropdown + filter chips |
| `CategoryPicker` | ReceiptDetail | Chip-based category tag selector |
| `MonthlySummary` | Dashboard | Card showing month total + count |
| `SettingsForm` | Settings | Currency select, OCR lang select, export buttons, API URL input |

## State management

Use **Zustand** with a single `useReceiptStore`:

```ts
interface ReceiptStore {
  receipts: Receipt[]
  current: Receipt | null
  isLoading: boolean
  loadAll: () => Promise<void>
  loadOne: (id: string) => Promise<void>
  save: (receipt: Receipt) => Promise<void>
  remove: (id: string) => Promise<void>
  search: (query: string) => Receipt[]
}
```

## Routing to set up in `App.tsx`

Replace placeholder routes with:

```tsx
<Route path="/dashboard" component={Dashboard} />
<Route path="/scan" component={NewScan} />
<Route path="/receipts" exact component={ReceiptsList} />
<Route path="/receipts/:id" component={ReceiptDetail} />
<Route path="/settings" component={Settings} />
<Redirect exact from="/" to="/dashboard" />
```

## App ID update

Update `capacitor.config.ts`:

```ts
appId: 'com.financetracker.app',
appName: 'Receipt Tracker',
```

Also update Android package name in `android/app/src/main/AndroidManifest.xml` and `android/app/build.gradle`.

## UI framework notes

- Use Ionic components throughout: `IonPage`, `IonHeader`, `IonToolbar`, `IonContent`, `IonCard`, `IonList`, `IonItem`, `IonInput`, `IonButton`, `IonFab`, `IonSearchbar`, `IonSelect`, `IonChip`, `IonModal`, `IonToast`, etc.
- Dark mode support is already enabled via `dark.system.css`
- Theme variables in `src/theme/variables.css`
- Use CSS modules or plain CSS files alongside components

## Build & run

```bash
bun run dev          # Web dev server
bun run build        # Production build
bunx cap sync android
bunx cap run android # Run on connected device/emulator
```