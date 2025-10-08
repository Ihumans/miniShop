import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Header from "./Layout/Header";
import Products from "./components/Products";
import { CartProvider } from "./hooks/useCart";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Products />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
