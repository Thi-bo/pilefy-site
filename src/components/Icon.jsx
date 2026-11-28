import {
  ScanLine, Combine, Minimize2, Scissors, LayoutGrid, PenLine, LockKeyhole,
  ScanText, RefreshCw, Crop, Share2, FolderLock,
} from 'lucide-react'

const map = {
  scan: ScanLine, merge: Combine, compress: Minimize2, split: Scissors,
  organize: LayoutGrid, sign: PenLine, lock: LockKeyhole, ocr: ScanText,
  convert: RefreshCw, crop: Crop, open: Share2, folder: FolderLock,
}

export default function Icon({ name, size = 22 }) {
  const C = map[name] ?? ScanLine
  return <C size={size} strokeWidth={1.8} aria-hidden="true" />
}
