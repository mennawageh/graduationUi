import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layouts/MainLayout"
import DashLayout from "../Layouts/DashLayout";
import SimulationLayout from "../Layouts/SimulationLayout";
import { HomePage, AboutUs, Resoursec, Pricing, ProductPage, Dashboard, Support, Employees, ErrorPage, Settings, Simulations, Reports, Notifications, Simulationlib, Loading } from "../Pages";
import {Scheduling,Targeting,Training,Configuration}from"../components/SimulationForms"


export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "AboutUs", element: <AboutUs /> },
      { path: "Resoursec", element: <Resoursec /> },
      { path: "ProductPage", element: <ProductPage /> },
      { path: "Pricing", element: <Pricing /> },

    ],
  },
  {
     path:"Loading",
     element: <Loading/>
  },
  {
    path: "/dashboard",
    element: <DashLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "Simulations", element: <Simulations /> },
      { path: "employees", element: <Employees /> },
      { path: "reports", element: <Reports /> },
      { path: "support", element: <Support /> },
      { path: "notifications", element: <Notifications /> },
      { path: "settings", element: <Settings /> },
      { path: "Simulations/simulationlib", element: <Simulationlib /> },
      {
        path: "",
        element: <SimulationLayout/>,
        children: [{
          path: "Simulations/newSimulation",
          children: [
            { index: true, element: <Targeting/> },
            { path: "Configuration", element: <Configuration /> },
            { path: "Training", element: <Training /> },
            { path: "Scheduling", element: <Scheduling /> },

          ],
        },],
      },

    ],
  },


]);