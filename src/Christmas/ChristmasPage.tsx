import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import ChristmasMenu from './ChristmasMenu'

// 写真は昨年(2025)のクリスマスコースのもの。今年のメニューと一部異なるため注記を表示する
const DISH_PHOTOS = ['amuse', 'cocktail', 'pie', 'fish', 'beef', 'dessert'] as const

// 2026クリスマスコース専用ページ。バナーと同じ赤 + 金のトーンで統一する
const ChristmasPage = ({ }) => {
    const { t } = useTranslation()
    const k = (key: string) => t(`homePage.christmas.${key}`)
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'tween', duration: 0.6, ease: 'easeInOut' }}
            className='w-full text-[16px] mt-4 mb-16 mx-auto md:mx-0 px-[5%] md:px-0'
        >
            <div className='bg-gradient-to-br from-[#b3121a] via-[#9a0f17] to-[#6b080d] text-white shadow-md overflow-hidden'>
                {/* ヒーロー: 左に見出し、右にツリー写真(斜めカット) */}
                <section className='relative h-[220px] sm:h-[300px] md:h-[360px] overflow-hidden'>
                    <img
                        src='/images/christmas/tree2.jpg'
                        alt={k('photo.tree2')}
                        className='absolute right-0 top-0 h-full w-[48%] object-cover object-[60%_65%]'
                        style={{ clipPath: 'polygon(22% 0, 100% 0, 100% 100%, 0 100%)' }}
                    />
                    <div className='relative h-full w-[56%] flex flex-col justify-center pl-5 pr-2 md:pl-12 md:pr-4'>
                        <p
                            className='whitespace-nowrap w-fit -ml-[0.5em] pl-[0.5em] pr-[0.5em] py-[0.15em] text-[34px] sm:text-[56px] md:text-[78px] leading-[1.25] bg-gradient-to-b from-[#ffd76a] to-[#e39a1b] bg-clip-text text-transparent'
                            style={{ fontFamily: "'Great Vibes', cursive" }}
                        >
                            Merry Christmas
                        </p>
                        <h1
                            className='mt-3 md:mt-5 font-bold whitespace-nowrap tracking-wide'
                            style={{ fontSize: 'clamp(11px, 2.4vw, 26px)' }}
                        >
                            {k('title')}
                        </h1>
                        <p className='mt-1 md:mt-2 text-[12px] sm:text-base md:text-lg'>{k('period')}</p>
                        <p className='mt-1 text-[10px] sm:text-sm text-white/80'>{k('only')}</p>
                    </div>
                    <div className='absolute right-3 bottom-3 md:right-6 md:bottom-6 -rotate-6 grid place-content-center rounded-full bg-white text-[#7d0a10] font-bold text-center leading-tight shadow-lg border-2 border-dashed border-[#e39a1b] w-[64px] h-[64px] sm:w-[90px] sm:h-[90px] md:w-[110px] md:h-[110px]'>
                        <span className='text-[10px] sm:text-xs md:text-sm'>12/24 · 25</span>
                        <span className='text-[13px] sm:text-xl md:text-2xl'>{k('bannerTag')}</span>
                    </div>
                </section>

                {/* メニュー */}
                <section className='px-4 md:px-10 pt-10 pb-14'>
                    <ChristmasMenu />
                </section>

                {/* 写真ギャラリー(ポラロイド風。少し傾けて並べる) */}
                <section className='px-4 md:px-10 pb-14 text-center'>
                    <h2
                        className='w-fit mx-auto px-[0.5em] py-[0.15em] text-3xl md:text-5xl leading-[1.3] bg-gradient-to-b from-[#ffd76a] to-[#e39a1b] bg-clip-text text-transparent'
                        style={{ fontFamily: "'Great Vibes', cursive" }}
                    >
                        Gallery
                    </h2>
                    <p className='text-sm mt-2 text-white/80'>{k('photosNote')}</p>
                    <div className='mt-8 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8'>
                        {DISH_PHOTOS.map((name, i) => (
                            <figure
                                key={name}
                                className={`bg-white p-2 pb-8 md:p-3 md:pb-12 shadow-xl hover:rotate-0 hover:scale-105 duration-500 ${i % 2 === 0 ? '-rotate-2' : 'rotate-2'}`}
                            >
                                <img
                                    src={`/images/christmas/${name}.jpg`}
                                    alt={k(`photo.${name}`)}
                                    loading='lazy'
                                    className='w-full aspect-[4/5] object-cover'
                                />
                            </figure>
                        ))}
                    </div>
                </section>
            </div>

            <div className='text-center mt-10'>
                <Link to='/menu' className='hover:underline'>{k('backToMenu')}</Link>
            </div>
        </motion.div>
    )
}

export default ChristmasPage
