import { useTranslation } from 'react-i18next'

// キーボード利用者がナビゲーションを飛ばして本文へ移動できるリンク(WCAG 2.4.1)。フォーカス時のみ表示する
const SkipLink = ({ }) => {
    const { t } = useTranslation()
    return (
        <a
            href='#main'
            className='sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:shadow-md focus:outline focus:outline-2 focus:outline-blue-950'
        >
            {t('navbar.skip')}
        </a>
    )
}

export default SkipLink
