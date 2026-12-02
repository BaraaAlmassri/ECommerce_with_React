import { createBrowserRouter } from "react-router";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/home/Home";
import AuthLayout from "./layouts/AuthLayout";
import Register from "./pages/register/Register";
import Login from "./pages/login/Login";
import Resetpassword from "./pages/reset/Resetpassword";
import SendCode from "./pages/code/SendCode";
import ProductsDetails from "./pages/proddetails/ProductsDetails";
import Cart from "./pages/cart/Cart";
import ProtectedRouter from "./ProtectedRouter";
import Checkout from "./pages/checkout/Checkout";
import ProfileLayout from "./pages/profile/ProfileLayout";
import ProfileInfo from "./pages/profile/ProfileInfo";
import ProfileOrders from "./pages/profile/ProfileOrders";
import ProductsByCategory from "./pages/productsbycategory/ProductsByCategory";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children :[
        {
            index:true , 
            element : <Home></Home>
        },
        {
            path:'/products/:id',
            element : <ProductsDetails />
        },
        {
            path:'/products/category/:categoryId',
            element:<ProductsByCategory />
        },

        {
            element : <ProtectedRouter></ProtectedRouter>,
            children:[
                {
                    path:'/Cart',
                    element:<Cart />
                },
                {
                    path:'/Checkout',
                    element:<Checkout />
                },
                {
                    path:'/profile',
                    element:<ProfileLayout />,
                    children :[
                        {
                            index : true , 
                            element : <ProfileInfo />
                        },

                        {
                            path : 'orders',
                            element : <ProfileOrders />
                        }
                        
                    ]
                }
            ]
        }
    ]
  },
  {
    element : <AuthLayout></AuthLayout>,
    children:[
        {
            path:'/register',
            element:<Register></Register>
        },
        {
            path:'/login',
            element:<Login></Login>
        },
        {
            path:'/resetpassword',
            element:<Resetpassword></Resetpassword>
        },
        {
            path:'/code',
            element:<SendCode></SendCode>
        }
    ]
  }
]);


export default router;
