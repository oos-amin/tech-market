import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/main/HomePage";
import NotFound from "./pages/main/NotFound";
import MainLayout from "./layout/MainLayout";
import ProductPage from "./pages/main/ProductPage";
import CartPage from "./pages/main/CartPage";
import ProductsPage from "./pages/main/ProductsPage";
import { CartContextProvider } from "./context/CartContext";

function App() {
  return (
    <>
      <CartContextProvider>
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:productId" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </MainLayout>
      </CartContextProvider>
    </>
  );
}

export default App;
