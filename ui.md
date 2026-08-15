# UI Spec — Receipt Tracker App

## Navigation (sidemenu)

```
☰  Receipt Tracker
   ├── 📊  Dashboard
   ├── ➕  New Scan
   ├── 📋  All Receipts
   └── ⚙️  Settings
```

---

## Screen 1 — Dashboard (Home)

```
┌─────────────────────────────┐
│  ☰  Receipt Tracker         │
│                             │
│  [ 📷 Quick Scan ]          │
│                             │
│  Recent Receipts            │
│  ┌───────────────────────┐  │
│  │ 🏪 Warung Makmur      │  │
│  │   Rp 45.000  •  2h ago│  │
│  ├───────────────────────┤  │
│  │ 🏪 GrabCar Wira       │  │
│  │   Rp 23.500  •  yesterday│
│  ├───────────────────────┤  │
│  │ 🏪 Indomaret          │  │
│  │   Rp 127.800  •  Mon  │  │
│  └───────────────────────┘  │
│         [See all →]         │
│                             │
│  This Month: Rp 4.2M       │
│  12 receipts               │
└─────────────────────────────┘
```

**Elements:**
- Header with sidemenu toggle + title
- Quick Scan button (big, prominent)
- Recent receipts list (thumbnail + merchant + amount + relative date)
- Monthly summary card (total spent, count)

---

## Screen 2 — New Scan

```
┌─────────────────────────────┐
│  ←  New Scan                │
│                             │
│  ┌─────────────────────┐    │
│  │                     │    │
│  │    Drop image/PDF   │    │
│  │    or tap to browse │    │
│  │                     │    │
│  │  [📸] [📁] [🔗]     │    │
│  └─────────────────────┘    │
│   Camera  Gallery   Share   │
│                             │
│  ── OR ──                  │
│                             │
│  [ 📤 Receive from app ]    │
│   (waiting for share...)    │
│                             │
│  (After OCR)                │
│  ┌─────────────────────┐    │
│  │ Preview Image       │    │
│  └─────────────────────┘    │
│  Extracted:                 │
│  Merchant: [Waroeng SS   ] │
│  Date:     [2026-08-07   ] │
│  Total:    [Rp 45,000    ] │
│  ┌─────────────────────┐    │
│  │ ✏️ Edit    ✅ Save  │    │
│  └─────────────────────┘    │
└─────────────────────────────┘
```

**Elements:**
- Drop zone with drag-and-drop support (web)
- 3 action buttons: Camera, Gallery, Receive Share
- "Receive from app" button that opens the share listener
- After OCR: image preview + editable parsed fields
- Save / Edit buttons

**Share intent flow:** When user shares from banking app → app opens directly to this screen with the file pre-loaded and OCR running automatically.

---

## Screen 3 — All Receipts

```
┌─────────────────────────────┐
│  ←  All Receipts   🔍      │
│                             │
│  [Search receipts...      ] │
│                             │
│  ┌─────────────────────┐    │
│  │ 🏪 Waroeng SS       │    │
│  │   Rp 45.000         │    │
│  │   7 Aug 2026 • Card │    │
│  │   [📄 Receipt.jpg]  │    │
│  ├─────────────────────┤    │
│  │ 🏪 GrabCar Wira     │    │
│  │   Rp 23.500         │    │
│  │   6 Aug 2026 • QRIS │    │
│  │   [📄 Receipt.pdf]  │    │
│  └─────────────────────┘    │
│                             │
│  Sort: Date ↓ | Filter: ☰  │
└─────────────────────────────┘
```

**Elements:**
- Search bar (filter by merchant, amount, date)
- Receipt cards with: merchant, amount, date, payment method (if detected), file type icon
- Sort dropdown (date, amount, merchant A-Z)
- Pull-to-refresh
- Long-press to delete / multi-select

---

## Screen 4 — Receipt Detail

```
┌─────────────────────────────┐
│  ←  Receipt Detail    ⋮     │
│                             │
│  ┌─────────────────────┐    │
│  │   Original Image    │    │
│  │   (tap to fullscreen│    │
│  └─────────────────────┘    │
│                             │
│  ┌─ Parsed Data ──────────┐ │
│  │ Merchant   Waroeng SS  │ │
│  │ Date       7 Aug 2026  │ │
│  │ Total      Rp 45.000   │ │
│  │ Payment    QRIS        │ │
│  │ Category   🍜 Food     │ │
│  │ Notes      [...............]│
│  └─────────────────────────┘ │
│                             │
│  ┌─ Raw OCR Text ─────────┐ │
│  │ WAROENG SS             │ │
│  │ JL. Jend. Sudirman ... │ │
│  │ Total: Rp45.000        │ │
│  │ Tunai                  │ │
│  └─────────────────────────┘ │
│                             │
│  [ ✏️ Edit ] [ 📤 Share ]   │
│  [ 🗑️ Delete ]             │
└─────────────────────────────┘
```

**Elements:**
- Image/carousel viewer (original receipt image)
- Parsed data card with editable fields
- Category assignment (tagging)
- Notes field
- Raw OCR text (collapsible, for debugging)
- Action buttons: Edit, Share (export), Delete

---

## Screen 5 — Settings

```
┌─────────────────────────────┐
│  ←  Settings                │
│                             │
│  Default Currency           │
│  [ IDR (Rp)        ▼]      │
│                             │
│  OCR Language               │
│  [ Indonesian ▼]            │
│                             │
│  Auto-save after scan       │
│  [🔘 On]                    │
│                             │
│  Export Data                │
│  [ 📥 CSV ] [ 📥 JSON ]    │
│                             │
│  API Connection             │
│  (future: sync to server)   │
│  Server URL: [...............]│
│                             │
│  About                      │
└─────────────────────────────┘
```

---

## Side Menu

```
┌─────────────────────────────┐
│  ☰ Menu                    │
│                             │
│  📊 Dashboard               │
│  ➕ New Scan                │
│  📋 All Receipts            │
│  ⚙️ Settings                │
│                             │
│  ───────────────            │
│                             │
│  Receipts this month: 12   │
│  Total spent: Rp 4.2M      │
└─────────────────────────────┘
```

---

## Share Intent Dialog

When user shares from banking app:

```
┌─────────────────────────────┐
│  📥 Receipt Received!      │
│                             │
│  Processing "bukti_bayar    │
│  _qris.jpg"...              │
│                             │
│  [🔵🔵🔵🔵⚪ Analyzing...]│
│                             │
│  ─────────────────────     │
│  Merchant: [Auto-detect]   │
│  Amount:   [Auto-detect]   │
│                             │
│  [  Save  ] [  Cancel  ]   │
└─────────────────────────────┘
```

---

## Components Summary

| Component | Used In | Notes |
|---|---|---|
| `ReceiptCard` | Dashboard, All Receipts | Thumbnail + merchant + amount + date |
| `FileDropzone` | New Scan | Drag-drop area + camera/gallery buttons |
| `OcrProgress` | New Scan, Share Dialog | Animated progress indicator |
| `ParsedFields` | New Scan, Receipt Detail | Editable form fields for receipt data |
| `ImageViewer` | Receipt Detail | Fullscreen image/carousel |
| `RawOcrText` | Receipt Detail | Collapsible raw text |
| `SearchBar` | All Receipts | With debounced search |
| `SortFilter` | All Receipts | Sort + filter controls |
| `CategoryPicker` | Receipt Detail | Tag assignment |
| `MonthlySummary` | Dashboard | Stats card |
| `SettingsForm` | Settings | Currency, language, export |