import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

// トップページ用のクリスマスバナー(赤いパネル + 写真2枚 + 日付タグ)。クリックで /christmas へ遷移する
// 12/24・25限定のため、期間終了後はHomepage.tsxから外す
const ChristmasBanner = ({ }) => {
    const { t } = useTranslation()
    return (
        <Link
            to='/christmas'
            aria-label={`${t('homePage.christmas.bannerTitle')} ${t('homePage.christmas.bannerSub')}`}
            className='group relative block mx-[5%] md:mx-0 mt-4 mb-6 h-[150px] sm:h-[200px] md:h-[240px] overflow-hidden bg-[#fdeeee] shadow-md'
        >
            {/* 右側の写真(ツリー + ケーキ) */}
            <div className='absolute right-0 top-0 h-full w-[54%] flex'>
                {/* ツリーは全体が見えるよう contain で表示し、余白は同じ写真のぼかしで埋める */}
                <div className='relative h-full w-[55%] overflow-hidden bg-[#d9d4cc]'>
                    <img
                        src='/images/christmas/tree2.jpg'
                        alt=''
                        aria-hidden='true'
                        className='absolute inset-0 h-full w-full object-cover blur-md scale-110'
                    />
                    <img
                        src='/images/christmas/tree2.jpg'
                        alt=''
                        className='relative h-full w-full object-contain group-hover:scale-105 duration-700'
                    />
                </div>
                <img
                    src='/images/christmas/dessert.jpg'
                    alt=''
                    className='h-full w-[45%] object-cover object-[50%_45%] border-l-2 border-white group-hover:scale-105 duration-700'
                />
            </div>
            {/* 左側の赤いパネル */}
            <div
                className='absolute left-0 top-0 h-full w-[56%] bg-gradient-to-br from-[#b3121a] to-[#7d0a10] flex flex-col justify-center pl-[5%] pr-[8%] text-white'
                style={{ clipPath: 'polygon(0 0, 100% 0, 86% 100%, 0 100%)' }}
            >
                {/* 筆記体の飾りが切れないよう、グラデーション文字の描画範囲に余白を持たせる */}
                <p
                    className='whitespace-nowrap w-fit -ml-[0.5em] pl-[0.5em] pr-[0.5em] py-[0.15em] text-[26px] sm:text-[40px] md:text-[52px] leading-[1.25] bg-gradient-to-b from-[#ffd76a] to-[#e39a1b] bg-clip-text text-transparent'
                    style={{ fontFamily: "'Great Vibes', cursive" }}
                >
                    Merry Christmas
                </p>
                <p className='mt-1 md:mt-2 font-bold whitespace-nowrap text-[11px] sm:text-base md:text-xl tracking-wide md:tracking-wider'>
                    {t('homePage.christmas.bannerTitle')}
                </p>
                <p className='text-[10px] sm:text-sm md:text-base'>
                    {t('homePage.christmas.bannerSub')}
                </p>
                <span className='mt-2 md:mt-3 w-fit rounded-full bg-white text-[#b3121a] font-bold text-[11px] sm:text-sm px-3 sm:px-5 py-[2px] sm:py-1 group-hover:bg-[#ffd76a] duration-300'>
                    {t('homePage.christmas.bannerBtn')} →
                </span>
            </div>
            {/* 日付タグ(ツリーを隠さないよう、赤パネルと写真の境目の下寄りに置く) */}
            <div className='absolute left-[42%] bottom-2 md:bottom-4 -rotate-6 hidden sm:grid place-content-center rounded-full bg-white text-[#b3121a] font-bold text-center leading-tight shadow-lg border-2 border-dashed border-[#e39a1b] w-[56px] h-[56px] sm:w-[78px] sm:h-[78px] md:w-[92px] md:h-[92px]'>
                <span className='text-[9px] sm:text-[11px] md:text-xs'>12/24 · 25</span>
                <span className='text-[12px] sm:text-lg md:text-xl'>{t('homePage.christmas.bannerTag')}</span>
            </div>
        </Link>
    )
}

export default ChristmasBanner
