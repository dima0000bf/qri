import { cn } from '@/util/cn'
import { PropsWithChildren } from 'react'
import style from './index.scss'

type ShadowMode = 'blured-spot'

type Props = {
  className?: string
  shadowMode?: ShadowMode
}

export function Text({
  children,
  className,
  shadowMode,
  ...rest
}: PropsWithChildren<Props>) {
  return (
    <span
      {...rest}
      className={cn(shadowMode === 'blured-spot' && style.bluredSpot, className)}
    >
      {children}
    </span>
  )
}
