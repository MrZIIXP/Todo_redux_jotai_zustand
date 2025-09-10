import { createBrowserRouter, Link, RouterProvider, useLocation } from "react-router-dom"
import Layout from './components/Layout'
import Zustand from './components/ZustandAsync'
import ReduxAsync from './components/ReduxAsync'
import ReduxSync from './components/ReduxSync'
import ZustandSync from './components/ZustandSync'
import JotaiAsync from './components/JotaiAsync'
import JotaiSync from './components/JotaiSync'
import JotaiById from './components/JotaiById'
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <div className='flex justify-center items-center h-[60vh]'>Welcome to Redux and Zustand Todo's</div>
        },
        {
          path: "/zustand",
          element: <div className='h-[30vh] pt-6 flex gap-3 justify-center px-[10%]'>
            <Link to="/zustand/async" className='px-10 py-6 flex items-center text-white rounded-lg border-2 text-2xl hover:shadow-xl hover:scale-105 transition-all duration-300 border-blue-300 bg-blue-500 hover:bg-blue-600'>Async Todo</Link>
            <Link to="/zustand/sync" className='px-10 py-6  flex items-center rounded-lg text-white border-2 text-2xl hover:shadow-xl hover:scale-105 transition-all duration-300 border-blue-300 bg-blue-500 hover:bg-blue-600'>Sync Todo</Link>
          </div>,
        },
        {
          path: "/zustand/sync",
          element: <ZustandSync />
        },
        {
          path: "/zustand/async",
          element: <Zustand />,
        },
        {
          path: "/redux",
          element: <div className='h-[30vh] pt-6 flex gap-3 justify-center px-[10%]'>
            <Link to="/redux/async" className='px-10 py-6 flex items-center text-white rounded-lg border-2 text-2xl hover:shadow-xl hover:scale-105 transition-all duration-300 border-blue-300 bg-blue-500 hover:bg-blue-600'>Async Todo</Link>
            <Link to="/redux/sync" className='px-10 py-6  flex items-center rounded-lg text-white border-2 text-2xl hover:shadow-xl hover:scale-105 transition-all duration-300 border-blue-300 bg-blue-500 hover:bg-blue-600'>Sync Todo</Link>
          </div>,
        },
        {
          path: "/redux/async",
          element: <ReduxAsync />
        },
        {
          path: "/redux/sync",
          element: <ReduxSync />
        },
        {
          path: "/jotai",
          element: <div className='h-[30vh] pt-6 flex gap-3 justify-center px-[10%]'>
            <Link to="/jotai/async" className='px-10 py-6 flex items-center text-white rounded-lg border-2 text-2xl hover:shadow-xl hover:scale-105 transition-all duration-300 border-blue-300 bg-blue-500 hover:bg-blue-600'>Async Todo</Link>
            <Link to="/jotai/sync" className='px-10 py-6  flex items-center rounded-lg text-white border-2 text-2xl hover:shadow-xl hover:scale-105 transition-all duration-300 border-blue-300 bg-blue-500 hover:bg-blue-600'>Sync Todo</Link>
          </div>,
        },
        {
          path: "/jotai/async",
          element: <JotaiAsync />
        },
        {
          path: "/jotai/sync",
          element: <JotaiSync />
        },
        {
          path: "/jotai/sync/:id",
          element: <JotaiById />
        },
        {
          path: "/jotai/async/:id",
          element: <JotaiById />
        }
      ]
    }
  ])
  return (
    <RouterProvider router={router}></RouterProvider>
  )
}

export default App
