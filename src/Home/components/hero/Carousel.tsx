import { FC, useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { BsPause, BsPlay } from 'react-icons/bs'
import { useTranslation } from 'react-i18next'

const images = [
    "/images/top-1.jpg",
    "/images/店内８.jpg",
    "/images/Face book/_MG_9831.JPG",
    "/images/hayamahero.jpg"
]

const Carousel = ({ }) => {
    const { t } = useTranslation()
    // 動きを減らす設定のユーザーには、自動再生を止めフェードも無効にする(WCAG 2.2.2 / 2.3.3)
    const [reduceMotion] = useState<boolean>(
        () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
    // 自動で切り替わるスライドを、利用者が一時停止できるようにする(WCAG 2.2.2)
    const [paused, setPaused] = useState<boolean>(reduceMotion)
    const [currentSlide, setCurrentSlide] = useState<number>(0)
    const [nextSlide, setNextSlide] = useState<number>(1)
    const [prevSlide, setPrevSlide] = useState<number>(images.length - 1)
    useEffect(()=>{
        setNextSlide(currentSlide + 1 == images.length ? 0 : currentSlide + 1)
        setPrevSlide(currentSlide - 1 == -1 ? images.length - 1 : currentSlide - 1)
    })


    const [showNext, setShowNext] = useState<boolean>(false)
    const [showPrev, setShowPrev] = useState<boolean>(false)

    const handleShowNext = () => {
        setShowPrev(false)
        setShowNext(true)
        setCurrentSlide(nextSlide)
        
    }
    const handleShowPrev = () => {
        setShowNext(false)
        setShowPrev(true)
        setCurrentSlide(prevSlide)
        
    }
    useEffect(()=>{
        if (paused) return
        let timer = setInterval(() => {
            handleShowPrev()
        }, 10000);
        return ()=>{
            if(timer) {
                clearInterval(timer)
            }
        }
    })
    
    
    return (
        <div className='showBtns relative w-full  overflow-hidden text-white md:aspect-[2000/871]' >
            <AnimatePresence key={currentSlide}>
                <motion.div   
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, transition: { duration: reduceMotion ? 0 : 2 } }}
                    exit={{ opacity: 0, transition: { delay: reduceMotion ? 0 : 0.5, duration: reduceMotion ? 0 : 2 } }}
                    className='z-10 relative '>
                    <img
                        className='min-h-[400px]  md:h-auto object-cover'
                        height={871}
                        width={1920}
                        src={images[currentSlide]}
                        alt=''
                    />
                </motion.div>
                {showNext && <motion.div
                    className='absolute top-0 left-0 '>
                    <img
                    className='h-[400px] md:h-auto object-cover '
                        height={1080}
                        width={1920}
                        src={images[prevSlide]}
                        alt=''
                    />
                </motion.div>}
                {showPrev && <motion.div
                    className='absolute top-0 left-0 '>
                    <img
                    className='h-[400px] md:h-auto object-cover'
                        height={1080}
                        width={1920}
                        src={images[nextSlide]}
                        alt=''
                    />
                </motion.div>}
            </AnimatePresence>
            <button type='button' onClick={() => {handleShowNext()}}
                aria-label={t('navbar.slideNext') as string}
                className='absolute top-1/2 -translate-y-1/2 right-[2%] z-20 grid place-content-center w-11 h-11 text-white text-[40px] opacity-90 hover:opacity-100 hover:scale-110 drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white'>
                <FiChevronRight aria-hidden='true' strokeWidth={1.2} />
            </button>
            <button type='button' onClick={() => {handleShowPrev()}}
                aria-label={t('navbar.slidePrev') as string}
                className='absolute top-1/2 -translate-y-1/2 left-[2%] z-20 grid place-content-center w-11 h-11 text-white text-[40px] opacity-90 hover:opacity-100 hover:scale-110 drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white'>
                <FiChevronLeft aria-hidden='true' strokeWidth={1.2} />
            </button>
            <button type='button' onClick={() => setPaused(!paused)}
                aria-label={t(paused ? 'navbar.slidePlay' : 'navbar.slidePause') as string}
                aria-pressed={paused}
                className='absolute bottom-3 right-3 z-20 grid place-content-center w-6 h-6 text-white text-[24px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] hover:scale-110 duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white'>
                {paused ? <BsPlay aria-hidden='true' /> : <BsPause aria-hidden='true' />}
            </button>
        </div>
    )
}

export default Carousel