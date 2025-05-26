import { ScanResult } from '@/types/img-scan-result'
import { screenshotVideo } from '@/util/video'
import { BarcodeDetector, BarcodeFormat } from 'barcode-detector/ponyfill'
import { action, makeObservable, observable } from 'mobx'

const FORMATS: BarcodeFormat[] = ['qr_code', 'data_matrix']

export class BarcodeScan {
  @observable.ref public $result?: ScanResult

  private scanLoop: any

  constructor() {
    makeObservable(this)
  }

  public async scanImage(imgBlob: File) {
    const detector = new BarcodeDetector({ formats: FORMATS })

    const r = await detector.detect(imgBlob)
    console.log(r)

    return r.at(0)?.rawValue || ''
  }

  @action
  public async start(videoEl: HTMLVideoElement) {
    const detector = new BarcodeDetector({ formats: FORMATS })

    this.scanLoop = setInterval(async () => {
      const results = await detector.detect(videoEl)
      const first = results.at(0)

      if (!first) return
      if (!this.scanLoop) return

      this.$result = {
        text: first.rawValue,
        imgUrl: await screenshotVideo(videoEl),
      }
    }, 300)
  }

  public stop() {
    clearInterval(this.scanLoop)
    this.scanLoop = undefined
  }
}
