import Footer from "./components/Footer"
import LeftBox from "./components/LeftBox"
import Nav from "./components/Nav"
import SideBox from "./components/SideBox"

function App() {
  return (
    <div className='w-screen h-screen bg-black'>
      <Nav />
      <div className="flex">
        <SideBox />
        <LeftBox />
      </div>
      <Footer />

    </div>
  )
}

export default App