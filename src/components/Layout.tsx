import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import NavMenu from './NavMenu'

export default function Layout() {
  return (
    <main>
        <Header />
        <NavMenu />
        <Outlet />
    </main>
  )
}
