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

const baseURL="Portofolio";
const routes:RouteObject[]=[
    
    {
        path:'/Portofolio/',
        element: <Home />        
    },
    {
        path: '/skills',
        element:<Skills />
    },
    {
        path: '/project',
        element:<Project />
    }

]

export default routes;