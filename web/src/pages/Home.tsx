import BrowseLibrary from './home/BrowseLibrary'
import Features from './home/Features'
import GameRows from './home/GameRows'
import Hero from './home/Hero'
import KeepInTouch from './home/KeepInTouch'
import Testimonials from './home/Testimonials'
import { usePageMeta } from '../lib/seo'

export default function Home() {
  usePageMeta({ path: '/' })
  return (
    <>
      <Hero />
      <Features />
      <Testimonials />
      <BrowseLibrary />
      <GameRows />
      <KeepInTouch />
    </>
  )
}
