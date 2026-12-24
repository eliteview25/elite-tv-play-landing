import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import SupportPage from "./pages/SupportPage";

const App = () => {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/" || path === "/index.html") return <Index />;
  if (path === "/suporte") return <SupportPage />;
  return <NotFound />;
};
export default App;
