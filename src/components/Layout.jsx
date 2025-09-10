import React from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'

const Layout = () => {
	const location = useLocation()
	React.useEffect(() => {
		window.scrollTo(0, 0)
	}, [location])
	return (
		<div>
			<header className='flex top-0 py-4 gap-5 justify-center items-center fixed w-full bg-gradient-to-br from-blue-300 via-50% to-purple-300'>
				<Link to="/" className={`font-bold ${location.pathname === '/' && 'underline'}`}>Home</Link>
				<Link to="/zustand" className={`font-bold text-purple-900 ${location.pathname.includes("/zustand") && "underline"}`}>Zustand</Link>
				<Link to="/redux" className={`font-bold ${location.pathname.includes("/redux") && "underline"} text-blue-900`}>Redux</Link>
				<Link to="/jotai" className={`font-bold ${location.pathname.includes("/jotai") && "underline"} text-pink-900`}>Jotai</Link>
			</header>
			<div className='w-full mt-14'>
			<Outlet/>
			</div>
		</div>
	)
}

export default Layout