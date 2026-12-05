import { useTranslation } from 'react-i18next'
import PageTitle from '../components/ui/PageTitle'
import Schedule from './Schedule'
import Socials from './Socials'
import Call from './Call'
import Email from './Email'
import Notice from '../components/ui/Notice'

const Reservation = ({ }) => {
    const { t } = useTranslation()
    return (
        <div className='py-16 w-full flex flex-col gap-5 mx-auto items-center  px-[5%] '>
            <PageTitle>{t('navbar.reserve')}</PageTitle>
            <Schedule />
            {/* <Notice/> */}
            <hr className='border-dashed w-full' />
            <Email/>
            <hr className='border-dashed w-full' />
            <Call />
            <Socials />
        </div>
    )
}

export default Reservation