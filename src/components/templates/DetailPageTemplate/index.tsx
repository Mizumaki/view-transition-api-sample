import { Card } from '~/components/Card'
import styles from './DetailPageTemplate.module.css'
import { useCallback, useState } from 'react'

export const DetailPageTemplate = ({ id }: { id: string }) => {
  const [fullScreen, setFullScreen] = useState(false)
  const toggleFH = useCallback(() => setFullScreen(prev => !prev), [])

  switch (id) {
    case 'XXX':
      return (
        <div className={styles['container']}>
          <div className={styles['row']}>
            <div className={styles['card']}>
              <Card
                imgSrc='/images/fook-lam-moon.jpg'
                description='福臨門は美味い'
                fullVH
                fullScreen={fullScreen}
                vtTarget
                backButton
                onClick={toggleFH}
              />
            </div>
            <div className={styles['card']}>
              <Card
                imgSrc='/images/dim-sum_fukahire.jpg'
                description='フカヒレ餃子、魚翅灌湯餃'
                fullVH
                fullScreen={fullScreen}
                onClick={toggleFH}
              />
            </div>
            <div className={styles['card']}>
              <Card
                imgSrc='/images/tsubame.jpg'
                description='燕の巣入りココナッツミルク'
                fullVH
                fullScreen={fullScreen}
                onClick={toggleFH}
              />
            </div>
          </div>
          <div className={styles['row']}>
            <div className={styles['card']}>
              <Card
                imgSrc='/images/hongkong.jpg'
                description='香港は謎に細長いマンションが多い。'
                fullVH
                fullScreen={fullScreen}
                onClick={toggleFH}
              />
            </div>
          </div>
          <div className={styles['row']}>
            <div className={styles['card']}>
              <Card
                imgSrc='/images/sake.jpg'
                description='酒の文化はあまりない。'
                fullVH
                fullScreen={fullScreen}
                onClick={toggleFH}
              />
            </div>
          </div>
        </div>
      )
    case 'YYY': {
      return (
        <div className={styles['container']}>
          <div className={styles['row']}>
            <div className={styles['card']}>
              <Card
                imgSrc='/images/wine01.jpg'
                description='ワイン'
                fullVH
                vtTarget
                backButton
                orange
                fullScreen={fullScreen}
                onClick={toggleFH}
              />
            </div>
            <div className={styles['card']}>
              <Card
                imgSrc='/images/wine02.jpg'
                description='ワイン'
                fullVH
                fullScreen={fullScreen}
                onClick={toggleFH}
              />
            </div>
            <div className={styles['card']}>
              <Card
                imgSrc='/images/wine03.jpg'
                description='ワイン'
                fullVH
                fullScreen={fullScreen}
                onClick={toggleFH}
              />
            </div>
          </div>
          <div className={styles['row']}>
            <div className={styles['card']}>
              <Card
                imgSrc='/images/whisky.jpg'
                description='ウイスキー'
                fullVH
                orange
                fullScreen={fullScreen}
                onClick={toggleFH}
              />
            </div>
          </div>
          <div className={styles['row']}>
            <div className={styles['card']}>
              <Card
                imgSrc='/images/cooktail01.jpg'
                description='カクテル'
                fullVH
                fullScreen={fullScreen}
                onClick={toggleFH}
              />
            </div>
            <div className={styles['card']}>
              <Card
                imgSrc='/images/cooktail02.jpg'
                description='カクテル'
                fullVH
                fullScreen={fullScreen}
                onClick={toggleFH}
              />
            </div>
          </div>
        </div>
      )
    }
    default:
      return (
        <div>
          <p>Not Found</p>
        </div>
      )
  }
}
