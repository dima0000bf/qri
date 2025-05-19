import { useEffect, useState } from 'react'
import { SelectList } from '../../_uikit/SelectList'
import WebcamSVG from '@/assets/webcam.svg'
import { SelectProps } from '@/util/props'
import { enumerateDevices } from '@/util/device'
import { Text } from '../../_uikit/Text'
import style from './index.scss'

type Props = SelectProps & {}

export function WebcamDropdownList({ onSelect, selectId }: Props) {
  const [cams, setCams] = useState<MediaDeviceInfo[]>([])

  useEffect(() => void enumerateDevices().then(setCams), [])

  return (
    <SelectList
      selectId={selectId}
      onSelect={onSelect}
      list={{
        content: cams.map(cam => [cam.label, cam.label]),
      }}
      drawTitle={item => (
        <Text shadowMode="blured-spot" className={style.title}>
          <WebcamSVG />
          {item}
        </Text>
      )}
    ></SelectList>
  )
}
