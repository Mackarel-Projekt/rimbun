import { CapacitorShareTarget } from '@capgo/capacitor-share-target'
import type { SharedFile } from '@capgo/capacitor-share-target'

export async function listenForShares(
  onShare: (file: SharedFile) => void,
): Promise<() => void> {
  const listener = await CapacitorShareTarget.addListener('shareReceived', (event) => {
    const files = event.files || []
    for (const file of files) {
      onShare(file)
    }
  })

  return () => {
    listener.remove()
  }
}