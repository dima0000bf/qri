import { WebCam } from '@/classes/WebCam'
import { observer } from 'mobx-react-lite'
import { useEffect, useRef, useState } from 'react'
import { WebCamRender } from '../WebCamRender/WebCamRender'
import style from './index.scss'
import { $orientation, Orientation } from '@/store/orientation'
import { cn } from '@/util/cn'
import { Button } from '../_uikit/Button'
import { CornersFrame } from '../_uikit/CornersFrame'
import { WebcamDropdownList } from '../_dropdowns/WebcamSelectList'
import { openFileDialog } from '@/util/file-dialog'
import FolderSVG from '@/assets/folder.svg'
import HistorySVG from '@/assets/history.svg'
import InstallSVG from '@/assets/install.svg'
import { useNavigate } from 'react-router'
import { PATHS } from '@/routing/paths'
import { Link } from 'react-router-dom'
import { BarcodeScan } from '@/classes/BarcodeScan'
import { historyStore } from '@/store/history'
import { settingsStore } from '@/store/settings'
import { useMount, useUnmount } from '@/hooks/useMount'
import { installStore } from '@/store/install'
import { Text } from '../_uikit/Text'

export type CodeScanViewProps = {}

export const CodeScanView = observer(({}: CodeScanViewProps) => {
  const nav = useNavigate()

  const [cam] = useState(() => new WebCam())
  const [scan] = useState(() => new BarcodeScan())

  const videBoxRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const { $settings } = settingsStore
  const flip = $orientation.$value === Orientation.landscape
  const showInstall = installStore.$isInstallable && installStore.$isInstalled === false

  // Start cam
  useMount(async () => {
    cam.stop()
    await cam.start($settings.camera?.name)
    await cam.setSize(
      (videBoxRef.current?.clientWidth || 0) * 2,
      (videBoxRef.current?.clientHeight || 0) * 2
    )
  })
  useUnmount(() => {
    scan.stop()
    cam.stop()
  })

  // Start scan
  useEffect(() => {
    if (!cam.$stream) return

    const video = videoRef.current
    if (!video) return

    scan.stop()

    scan.start(video)
  }, [scan, cam.$stream])

  // Scan detected
  useEffect(() => {
    if (!scan.$result) return

    // TODO notify that scanned code is empty
    if (scan.$result.text === '') return

    scan.stop()

    historyStore.add(scan.$result)

    nav(PATHS.scanResult, {
      state: scan.$result,
    })
  }, [scan.$result])

  function handleCamSelect(name: string) {
    cam.stop()

    settingsStore.set({ camera: { name } })

    cam.start(name)
  }

  async function handleFiles() {
    const [file] = await openFileDialog()
    if (!file) return

    nav(PATHS.imageScan, {
      state: file,
    })
  }

  return (
    <div className={style.code_scan_box}>
      <div ref={videBoxRef} className={style.video_box}>
        {cam && (
          <WebCamRender
            className={cn(style.video, flip && style.flip)}
            cam={cam}
            fref={videoRef}
          />
        )}
      </div>

      <CornersFrame className={style.corners_frame} />

      <div className={style.top_controls}>
        {showInstall ? (
          <Button onClick={() => installStore.askInstallPWA()}>
            <InstallSVG />
          </Button>
        ) : (
          <div />
        )}
      </div>

      <div className={style.controls}>
        <div className={style.zoom}>
          <Button onClick={() => cam.setZoom(0)}>
            <Text shadowMode="blured-spot">x1</Text>
          </Button>
          <Button onClick={() => cam.setZoom(0.05)}>
            <Text shadowMode="blured-spot">x2</Text>
          </Button>
          <Button onClick={() => cam.setZoom(0.25)}>
            <Text shadowMode="blured-spot">x5</Text>
          </Button>
        </div>
        <Button onClick={() => cam.toggleLight()} className={style.flash}>
          <Text shadowMode="blured-spot">Light</Text>
        </Button>
        <Button className={style.file} onClick={handleFiles}>
          <Text shadowMode="blured-spot">
            <FolderSVG />
          </Text>
        </Button>
        <WebcamDropdownList
          className={style.camera}
          selectId={cam.$deviceName}
          onSelect={handleCamSelect}
        />
        <Link to={PATHS.history} className={style.settings}>
          <Button className={style.settings}>
            <Text shadowMode="blured-spot">
              <HistorySVG />
            </Text>
          </Button>
        </Link>
      </div>
    </div>
  )
})
