import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

// 2026クリスマスコースのメニュー内容(/christmas ページの赤い背景の上に載せる)
// 12/24・25限定のため、期間終了後は /christmas ルートとバナーを外す
const GOLD = 'text-[#ffd76a]'

const Dish = ({ label, dish }: { label: string; dish: string }) => (
    <div>
        <p className={`${GOLD} font-bold text-sm tracking-widest`}>{label}</p>
        <p className='mt-1'>{dish}</p>
    </div>
)

const CourseCard = ({ name, price, note, children }: { name: string; price: string; note?: string; children: React.ReactNode }) => (
    <div className='bg-white/10 border border-white/25 backdrop-blur-sm px-5 py-8 md:px-8 flex flex-col gap-6 text-center'>
        <div>
            <h3 className='text-lg md:text-xl font-bold tracking-wider'>{name}</h3>
            <p
                className={`${GOLD} text-3xl md:text-4xl mt-1`}
                style={{ fontFamily: "'Great Vibes', cursive" }}
            >
                {price}
            </p>
            {note && <p className='text-sm text-white/80 mt-1'>({note})</p>}
            <div className='mx-auto mt-3 h-[2px] w-12 bg-[#ffd76a]' />
        </div>
        {children}
    </div>
)

const ChristmasMenu = ({ }) => {
    const { t } = useTranslation()
    const k = (key: string) => t(`homePage.christmas.${key}`)
    return (
        <div className='flex flex-col gap-10'>
            <div className='grid md:grid-cols-2 gap-6'>
                <CourseCard name={k('select.name')} price={k('select.price')} note={k('select.note')}>
                    <Dish label={k('amuse')} dish={k('amuseDish')} />
                    <Dish label={k('cold')} dish={k('coldDish')} />
                    <div className='border border-white/40 rounded-2xl py-5 px-3 flex flex-col gap-5'>
                        <p className='text-sm text-white/80'>{k('choose')}</p>
                        <Dish label={k('fish')} dish={k('fishDish')} />
                        <Dish label={k('meat')} dish={k('meatDish')} />
                    </div>
                    <Dish label={k('dessert')} dish={k('dessertDish')} />
                    <p>{k('coffee')}</p>
                </CourseCard>

                <CourseCard name={k('full.name')} price={k('full.price')}>
                    <Dish label={k('amuse')} dish={k('amuseDish')} />
                    <Dish label={k('cold')} dish={k('coldDish')} />
                    <Dish label={k('warm')} dish={k('warmDish')} />
                    <Dish label={k('fish')} dish={k('fishDish')} />
                    <Dish label={k('meat')} dish={k('meatDish')} />
                    <Dish label={k('dessert')} dish={k('dessertDish')} />
                    <p>{k('coffee')}</p>
                </CourseCard>
            </div>

            <div className='flex flex-col items-center gap-4 text-center'>
                <p className='font-bold text-lg'>{k('reserve')}</p>
                <a href='tel:0468870099' className={`${GOLD} text-2xl font-bold tracking-wider hover:underline`}>
                    ☎ {k('tel')}
                </a>
                <Link
                    to='/reserve'
                    className='rounded-full bg-white text-[#7d0a10] font-bold px-10 py-3 hover:bg-[#ffd76a] duration-300'
                >
                    {k('cta')} →
                </Link>
                <p className='text-xs text-white/70 mt-2'>{k('caution')}</p>
            </div>
        </div>
    )
}

export default ChristmasMenu
