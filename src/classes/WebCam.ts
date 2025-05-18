import { detectFacingMode, FacingMode } from '@/types/facing'
import { getDeviceById, getDeviceByName } from '@/util/device'
import { action, computed, makeObservable, observable } from 'mobx'

const MAX_CAM_WIDTH = 500 //window.innerWidth * 2
const MAX_CAM_HEIGHT = 500

export class WebCam {
  public static get supported() {
    return !!navigator?.mediaDevices?.getUserMedia
  }

  @observable.ref public $stream?: MediaStream
  @observable.ref public $settings?: MediaTrackSettings
  @observable.ref public $capabilities?: MediaTrackCapabilities
  @observable public $deviceName?: string
  @observable public $isTorchOn = false

  @observable.ref private $track?: MediaStreamTrack | null

  constructor() {
    makeObservable(this)
  }

  @computed public get $flip() {
    return this.$facingMode === FacingMode.user ? -1 : 1
  }
  @computed public get $facingMode() {
    return detectFacingMode(this.$track?.label || '')
  }
  @computed public get $isReady() {
    return !!this.$track
  }

  @action
  public async start(name?: string) {
    const deviceId = await getDeviceByName(name || '').then(d => d?.deviceId)

    const videoCfg: MediaTrackConstraints = {
      frameRate: { ideal: 60 },
      noiseSuppression: { ideal: true },
      autoGainControl: { ideal: true },
      zoom: 0,
      width: { ideal: MAX_CAM_WIDTH },
      height: { ideal: MAX_CAM_HEIGHT },
      focusMode: { ideal: 'continuous' },
    }

    if (deviceId) {
      videoCfg.deviceId = { ideal: deviceId }
    } else {
      videoCfg.facingMode = [FacingMode.environment]
    }

    await this._start({
      audio: false,
      video: videoCfg,
    })
  }

  public stop() {
    this.$track?.stop()
    this.$stream?.stop?.()
  }

  public async toggleLight() {
    this.$isTorchOn = !this.$isTorchOn

    // this might not work, if device with torch and current camera are different
    // In that case u need find device with torch manually
    await this.$track?.applyConstraints({
      advanced: [{ torch: this.$isTorchOn }],
    })
  }

  public async setSize(w: number, h: number) {
    await this.$track?.applyConstraints({
      // its on purpose
      width: h,
      height: w,
    })
  }

  public async setZoom(scale0_1: number) {
    const min = this.$capabilities?.zoom?.min || 0
    const max = this.$capabilities?.zoom?.max || 0
    const zoom = min + (max - min) * scale0_1

    console.log(zoom)

    await this.$track?.applyConstraints({ zoom: { ideal: zoom } })
  }

  @action
  private async _start(constraints: MediaStreamConstraints) {
    this.$stream = await navigator.mediaDevices.getUserMedia(constraints)
    this.$track = this.$stream.getVideoTracks()[0]
    this.$settings = this.$track.getSettings()
    this.$capabilities = this.$track.getCapabilities()

    this.$deviceName = await getDeviceById(this.$settings.deviceId || '').then(
      d => d?.label
    )

    await this.$track.applyConstraints({
      focusMode: 'continuous' as MeteringMode,
    })
    await this.$track.applyConstraints({
      frameRate: this.$capabilities.frameRate?.max,
    })
  }
}
