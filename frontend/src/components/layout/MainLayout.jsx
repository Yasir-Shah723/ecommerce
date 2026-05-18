import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import AnnouncementBar from './AnnouncementBar'
import CustomCursor from './CustomCursor'
import Footer from './Footer'
import MobileMenu from './MobileMenu'
import Navbar from './Navbar'
import ScrollProgress from './ScrollProgress'
import QuickViewModal from '../product/QuickViewModal'
import ToastContainer from '../ui/Toast'
import FloatingActions from './FloatingActions'
import { pageTransition } from '../../animations/variants'

export default function MainLayout() {
  const location = useLocation()

  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <AnnouncementBar />
      <Navbar />
      <MobileMenu />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={pageTransition}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
      <QuickViewModal />
      <ToastContainer />
      <FloatingActions />
    </>
  )
}
