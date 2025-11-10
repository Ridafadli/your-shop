import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './coponents/Navbar';
import Shop from './pages/shop/Shop';
import Cart from './pages/cart/Cart';
import { useState } from 'react';
import useProducts from './useProducts';
import Categories from './pages/categories/categories';
import Categorie from './pages/categories/categorie';
import About from './pages/info/About';
import Contact from './pages/info/Contact';

function App() {

     const [productsInCart, setProductsInCart] = useState([]);
      const products = useProducts("https://fakestoreapi.com/products");
  
      const addCart = (id) => {
          const productAdd = products.find(prod => prod.id === id)
          if (window.confirm("Do you want to add this Product to Cart")) {
            setProductsInCart([...productsInCart, productAdd])
          }
      }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Shop addCart={addCart} />}/>
        <Route path='/cart' element={<Cart productsInCart={productsInCart} />}/>
        <Route path='/categories/*' element={<Categories addCart={addCart} />}/>
        <Route path='/categories/:category' element={<Categorie addCart={addCart} />}/>
        <Route path='*' element={<h1>404 - Page Not Found</h1>}/>
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
