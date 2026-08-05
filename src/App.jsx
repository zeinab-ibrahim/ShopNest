import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Only the Home page is implemented in this part of the project.
           Other nav links (Shop, Categories, Deals, About Us) point back
           here for now until teammates add their pages/routes. */}
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}

export default App
