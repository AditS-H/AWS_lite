import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Home from "./pages/Home.jsx";
import Plans from "./pages/Plans.jsx";
import Compare from "./pages/Compare.jsx";
import Blog from "./pages/Blog.jsx";
import Status from "./pages/Status.jsx";
import Billing from "./pages/Billing.jsx";
import DataDeletion from "./pages/DataDeletion.jsx";
import Refund from "./pages/Refund.jsx";
import Reseller from "./pages/Reseller.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/gpu-plans" element={<Plans />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/status" element={<Status />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/data-deletion" element={<DataDeletion />} />
          <Route path="/refund-policy" element={<Refund />} />
          <Route path="/reseller" element={<Reseller />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
