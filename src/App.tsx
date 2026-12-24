import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// This is a single-page landing page. No router or data client is needed.
const App = () => window.location.pathname === "/" || window.location.pathname === "/index.html" ? <Index /> : <NotFound />;
export default App;
