import { Link } from '@tanstack/react-router'
import { Card } from '~/components/Card'
import styles from './ListPageTemplate.module.css'
import { useCallback, useEffect, useState } from 'react'

// TODO: Use Global State instead
let SELECTED: string | undefined = undefined

export const ListPageTemplate = ({ slugs: _ }: { slugs: readonly string[] }) => {
  const [selected, setSelected] = useState(SELECTED)
  const xxxSelected = useCallback(() => setSelected('XXX'), [])
  const yyySelected = useCallback(() => setSelected('YYY'), [])

  useEffect(() => {
    SELECTED = selected
  }, [selected])

  return (
    <div className={styles['container']}>
      <ul>
        <li>
          <Link
            to='/posts/$id'
            params={{ id: 'XXX' }}
            viewTransition={{ types: ['card-zoom'] }}
            onClick={xxxSelected}
          >
            <Card
              mini
              vtTarget={selected === 'XXX'}
              imgSrc='/images/fook-lam-moon.jpg'
              description='香港旅行'
            />
          </Link>
        </li>
        <li>
          <Link
            to='/posts/$id'
            params={{ id: 'YYY' }}
            viewTransition={{ types: ['card-zoom'] }}
            onClick={yyySelected}
          >
            <Card
              mini
              vtTarget={selected === 'YYY'}
              imgSrc='/images/wine01.jpg'
              description='ワインは美味い'
              orange
            />
          </Link>
        </li>
      </ul>
    </div>
  )
}
