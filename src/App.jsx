import { lazy, Suspense } from "react"
import { Routes, Route } from "react-router-dom"
import Home from "./components/home/Home"
import ScrollToTop from "./components/global/ScrollToTop"
import Curtain from "./components/global/Curtain"

const Category = lazy(() => import("./components/works/Category"))
const Thesis = lazy(() => import("./components/works/thesis/Thesis"))
const CampaignStrategy = lazy(() => import("./components/works/campaign-strategy/CampaignStrategy"))
const BrandAndProductInnovation = lazy(() => import("./components/works/brand-and-product-innovation/BrandAndProductInnovation"))
const GraphicDesign = lazy(() => import("./components/works/graphic-design/GraphicDesign"))
const DigitalMedia = lazy(() => import("./components/works/digital-media/DigitalMedia"))
const Event = lazy(() => import("./components/event/Event"))
const EventDetail = lazy(() => import("./components/event/EventDetail"))
const Merch = lazy(() => import("./components/merch/Merch"))
const MerchDetail = lazy(() => import("./components/merch/MerchDetail"))

// Work detail pages, one chunk each: works/<category>/<Prefix><n>.jsx -> /category/<category>/<n>
const workRoutes = Object.entries(import.meta.glob("./components/works/*/*[0-9].jsx")).map(([file, load]) => {
  const [, category, n] = file.match(/works\/([^/]+)\/\D+(\d+)\.jsx$/)
  const Page = lazy(load)
  return <Route key={file} path={`/category/${category}/${n}`} element={<Page />} />
})

function App() {
  return (
    <>
      <ScrollToTop />
      <Curtain />
      <Suspense fallback={<div className="min-h-screen bg-custom-purple" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category" element={<Category />} />
          <Route path="/category/thesis" element={<Thesis />} />
          <Route path="/category/campaign-strategy" element={<CampaignStrategy />} />
          <Route path="/category/brand-and-product-innovation" element={<BrandAndProductInnovation />} />
          <Route path="/category/graphic-design" element={<GraphicDesign />} />
          <Route path="/category/digital-media" element={<DigitalMedia />} />
          <Route path="/event" element={<Event />} />
          <Route path="/event/:id" element={<EventDetail />} />
          <Route path="/merch" element={<Merch />} />
          <Route path="/merch/:id" element={<MerchDetail />} />
          {workRoutes}
        </Routes>
      </Suspense>
    </>
  )
}

export default App
