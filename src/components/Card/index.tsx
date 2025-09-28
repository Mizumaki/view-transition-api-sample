import { Link } from '@tanstack/react-router'
import styles from './Card.module.css'
import clsx from 'clsx'

type Props = {
  mini?: boolean
  fullVH?: boolean
  fullScreen?: boolean
  vtTarget?: boolean
  backButton?: boolean
  onClick?: () => void
  orange?: boolean
  imgSrc: string
  description: string
}

export const Card = ({
  mini,
  fullVH,
  fullScreen,
  vtTarget,
  backButton,
  onClick,
  orange,
  imgSrc,
  description,
}: Props) => {
  return (
    <div
      className={clsx(styles['container'], {
        [styles['mini']!]: mini,
        [styles['fullVH']!]: fullVH,
        [styles['fullScreen']!]: fullScreen,
        [styles['orange']!]: orange,
      })}
      style={
        vtTarget
          ? {
              viewTransitionName: `card`,
              contain: 'paint',
            }
          : undefined
      }
      onClick={onClick}
    >
      <div>
        <img
          src={imgSrc}
          style={
            vtTarget
              ? {
                  viewTransitionName: `card-img`,
                  contain: 'paint',
                }
              : undefined
          }
          // alt=''
        />
      </div>
      <div>
        <p>{description}</p>
        {backButton && (
          <Link to='/posts' viewTransition={{ types: ['card-zoom'] }}>
            一覧に戻る
          </Link>
        )}
      </div>
    </div>
  )
}
