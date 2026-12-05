import { FC, ReactNode } from 'react'

// 各ページの h1(WCAG 1.3.1)。既存のデザインは変えず、スクリーンリーダー向けにのみ表示する
const PageTitle: FC<{ children: ReactNode }> = ({ children }) => (
    <h1 className='sr-only'>{children}</h1>
)

export default PageTitle
