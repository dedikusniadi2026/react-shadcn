import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Layout from "./components/Layout";
import Protected from "./components/Protected";
import DashboardPage from './pages/DashboardPage';
import ProductTable from "./pages/ProductPage";
import UserTable from "./pages/Users/UserPage";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <Protected>
              <Layout>
                <DashboardPage />
              </Layout>
            </Protected>
          }
        />
        <Route
          path="/products"
          element={
            <Protected>
              <Layout>
                <ProductTable />
              </Layout>
            </Protected>
          }
        />

        <Route
          path="/users"
          element={
            <Protected>
              <Layout>
                <UserTable />
              </Layout>
            </Protected>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
