import Home from './home';
import Product from "./Product";
import Error from './Error';
import { createBrowserRouter ,RouterProvider } from 'react-router-dom';
import RootLayout from './RootLayout';
function App() {

  const router = createBrowserRouter([
    {
      path : '/',
      element : <RootLayout />,
      errorElement : <Error />,
      children:[ 
        {path : '/home',element :<Home />,},
        {path : '/Product',element : <Product />,}
      ],
    }
   
  ])
  return <RouterProvider router={router}/>;
}

export default App;
