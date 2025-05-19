import { HistoryItem } from '@/store/history'
import style from './index.scss'
import { memo } from 'react'
import { ShareButton } from '../_buttons/ShareButton'
import { ClipboardButton } from '../_buttons/ClipboardButton'
import { openLinkOrText } from '@/util/link'
import { Button } from '../_uikit/Button'
import BrowserSVG from '@/assets/browser.svg'

type Props = {
  data: HistoryItem
}

export const Item = memo(({ data }: Props) => {
  const date = new Date(data.date)
    .toLocaleDateString(undefined, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',

      hour: '2-digit',
      minute: '2-digit',
    })
    .toLowerCase()
    .replace(',', ' ')

  function openResult() {
    openLinkOrText(data.result.text)
  }

  return (
    <div className={style.item} onClick={openResult}>
      <div>{data.result.text}</div>
      <div className={style.controls}>
        <Button className={style.date}>{date}</Button>

        <ShareButton data={data.result.text} />
        <Button onClick={openResult}>
          <BrowserSVG />
        </Button>
        <ClipboardButton data={data.result.text} />
      </div>
    </div>
  )
})
