import { WebCam } from '@/classes/WebCam'
import { cn } from '@/util/cn'
import { ClassProp } from '@/util/props'
import { observer } from 'mobx-react-lite'
import React, { CSSProperties, useEffect, useRef } from 'react'
import style from './index.scss'
import { nil } from '@/util/nil'

export type WebCamRenderProps = {
  cam: WebCam
  fref?: React.MutableRefObject<HTMLVideoElement | nil>
} & ClassProp &
  React.JSX.IntrinsicElements['video']

export const WebCamRender = observer(
  ({ cam, className, fref, ...props }: WebCamRenderProps) => {
    const ref = useRef<HTMLVideoElement>(null)

    if (fref) fref.current = ref.current

    // Handle passing stream to video node
    useEffect(() => {
      const video = ref.current
      if (!video) return
      if (!cam.$stream) return

      video.srcObject = cam.$stream || null

      return () => {
        video.srcObject = null
      }
    }, [cam.$stream])

    const flipStyle: CSSProperties = { transform: `scaleX(${cam.$flip})` }

    return (
      <video
        style={flipStyle}
        className={cn(style.video_view, className)}
        autoPlay
        disablePictureInPicture
        playsInline
        controls={false}
        ref={ref}
        {...props}
      ></video>
    )
  }
)
