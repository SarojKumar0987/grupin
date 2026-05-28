import { HelmetProvider } from "react-helmet-async";
import { useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import routes from "./AllRoutes";

function App() {
  const [loading, setLoading] = useState(true);
  const router = createBrowserRouter(routes);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const Loader = () => {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-lg font-semibold">Loading...</p>
      </div>
    );
  };

  return (
    <HelmetProvider>
      {loading ? <Loader /> : <RouterProvider router={router} />}
    </HelmetProvider>
  );
}

export default App;
