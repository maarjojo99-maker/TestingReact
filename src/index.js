import ReactDOM from "react-dom/client";
import ProductsProvider from "./context/product-context";
import { BrowserRouter } from "react-router-dom";


import "./index.css";
import App from "./App";
import configureStore from "./hooks-store/products-store";
const root = ReactDOM.createRoot(document.getElementById("root"));

configureStore();

root.render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
);
