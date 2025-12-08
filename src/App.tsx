import NavBar from "./components/NavBar.tsx";
import Hero from "./components/Hero.tsx";
import Footer from "./components/Footer.tsx";
import Highlights from "./components/Highlights.tsx";
import ProductViewer from "./components/ProductViewer.tsx";
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)

function App() {
  return (
    <main>
      <NavBar></NavBar>
      <Hero></Hero>
      <Highlights></Highlights>
      <ProductViewer></ProductViewer>
      <Footer></Footer>
    </main>
  )
}

export default App
