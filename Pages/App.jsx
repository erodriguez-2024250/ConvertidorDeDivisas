import { Convertidor } from "../Components/convertidor/Convertidor"
import { Navbar } from "../Components/navbar/Navbar"
import { Footer } from "../Components/footer/Footer"

export default function App() {
  return (
    <main>
      <Navbar />
      <Convertidor />
      <Footer />
    </main>
  )
}
