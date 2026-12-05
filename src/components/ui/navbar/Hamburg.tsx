import { FC } from 'react'
import { useTranslation } from 'react-i18next'

interface HamburgProps {
  openMenu: boolean,
  setOpenMenu: Function
}

// モバイルメニューの開閉ボタン。キーボード操作とスクリーンリーダーに対応させるため <button> を使う(WCAG 2.1.1 / 4.1.2)
const Hamburg: FC<HamburgProps> = ({ openMenu, setOpenMenu }) => {
  const { t } = useTranslation()
  return (
    <button
      type='button'
      onClick={() => setOpenMenu(!openMenu)}
      aria-label={t(openMenu ? 'navbar.menuClose' : 'navbar.menuOpen') as string}
      aria-expanded={openMenu}
      aria-controls='mobile-menu'
      id='nav-icon4'
      className={(openMenu ? 'open ' : '') + 'w-[30px] h-[30px] fixed right-5 md:hidden z-50 p-0 bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-950'}
    >
      <span />
      <span />
      <span />
    </button>
  )
}

export default Hamburg
