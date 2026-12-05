import { FaPhoneAlt } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'

// 電話ボタン。<a> の中に <button> を入れる入れ子(WCAG 4.1.2 違反)を避け、リンク自体に名前を付ける
const Call = ({ }) => {
    const { t } = useTranslation()
    return (
        <a href='tel:046-887-0099' aria-label={t('navbar.call') as string} className='block p-5 text-[18px] md:hidden'>
            <FaPhoneAlt aria-hidden='true' />
        </a>
    )
}

export default Call
