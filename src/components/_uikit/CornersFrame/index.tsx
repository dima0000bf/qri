import style from './index.scss'
import { Corner } from '../Corner'
import { cn } from '@/util/cn'

type Props = {
  className?: string
}
export function CornersFrame({ className }: Props) {
  return (
    <div className={cn(style.corners, className)}>
      <Corner />
      <Corner className={style.rt} />
      <Corner className={style.rb} />
      <Corner className={style.lb} />
    </div>
  )
}
