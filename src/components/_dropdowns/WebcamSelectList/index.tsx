import { useEffect, useState } from 'react'
import { SelectList } from '../../_uikit/SelectList'
import WebcamSVG from '@/assets/webcam.svg'
import { ClassProp, SelectProps } from '@/util/props'
import { enumerateDevices } from '@/util/device'
import { Text } from '../../_uikit/Text'
import style from './index.scss'

type Props = SelectProps &
  ClassProp & {
    className?: string
  }

export function WebcamDropdownList({ onSelect, selectId, className }: Props) {
  const [cams, setCams] = useState<MediaDeviceInfo[]>([])

  useEffect(() => void enumerateDevices().then(setCams), [])

  return (
    <SelectList
      className={className}
      selectId={selectId}
      onSelect={onSelect}
      list={{
        content: cams.map(cam => [cam.label, cam.label]),
      }}
      drawTitle={item => (
        <>
          <WebcamSVG className={style.icon} />
          <Text shadowMode="blured-spot" className={style.title}>
            {item}
          </Text>
        </>
      )}
    ></SelectList>
  )
}
