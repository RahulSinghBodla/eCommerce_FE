import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Cart from './pages/Cart'
import ProductDetails from './pages/ProductDetails'
import ProductListing from './pages/ProductListing'
import UserProfile from './pages/UserProfile'
import Wishlist from './pages/Wishlist'
import Checkout from './pages/Checkout'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'

export default function App(){
  return(
    <Router>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/cart" element={<Cart />}/>
        <Route path="/productdetails/:prodId" element={<ProductDetails />}/>
        <Route path="/productlisting/:categoryName" element={<ProductListing />}/>
        <Route path="/userprofile" element={<UserProfile />}/>
        <Route path="/wishlist" element={<Wishlist />}/>
        <Route path="/checkout" element={<Checkout />}/>
      </Routes>
    </Router>
  )
}