import PageTitle from '../components/ui/PageTitle'
import Appeal from './components/appeal/Appeal'
import ChristmasBanner from './components/christmas/ChristmasBanner'
import HeroCarousel from './components/hero/HeroCarousel'
export default function Homeage() {
  return (
    <div className='gap-20 mb-10  h-fit'>
      <PageTitle>HAYAMA せた亭</PageTitle>
      <ChristmasBanner />
      <HeroCarousel />
      <Appeal/>
    </div>
  )
}
