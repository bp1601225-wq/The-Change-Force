import { createBrowserRouter } from "react-router"
import { AppLayout } from "../layouts/AppLayout"
import { About } from "../pages/About"
import { Approach } from "../pages/Approach"
import { Contact } from "../pages/Contact"
import { Home } from "../pages/Home"
import { Impact } from "../pages/Impact"
import { NotFound } from "../pages/NotFound"

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      { index: true, Component: Home },
      { path: "home", Component: Home },
      { path: "about", Component: About },
      { path: "impact", Component: Impact },
      { path: "approach", Component: Approach },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
])
