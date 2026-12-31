import type { RouteObject } from "react-router-dom";
import Home from "../components/pages/Home";
import Login from "../components/pages/Login";
import ProtectedRoute from "./ProtectedRoute";
import ListOrder from "../components/pages/ListOrder";
import DetailOrder from "../components/pages/DetailOrder";
import CreateOrder from "../components/pages/CreateOrder";
import Skills from "../components/pages/Skills";
import Navbar from "../components/ui/Navbar";
import Project from "../components/pages/Project";
import Contact from "../components/pages/Contact";

const baseURL="portofolio";
const routes:RouteObject[]=[
    
    {
        // path:'/portofolio/',
        path:'/'+baseURL+'/',
        element: <Home />        
    },
    {
        path: '/'+baseURL+'/skills',
        element:<Skills />
    },
    {
        path: '/'+baseURL+'/project',
        element:<Project />
    },
    {
        path: '/orders',
        element:<CreateOrder />
    },
    {
        path: '/'+baseURL+'/contact',
        element:<Contact />
    }

]

export default routes;