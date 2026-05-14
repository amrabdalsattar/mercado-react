import { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from '../cart/CartDrawer';
import { useCartStore } from '../../store';

const PageWrapper = ({ children, title }) => {
  const { isDrawerOpen } = useCartStore();

  useEffect(() => {
    if (title) {
      document.title = `${title} | Mercado`;
    }
  }, [title]);

  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="page-main container page-enter">
        {children}
      </main>
      <Footer />
      {isDrawerOpen && <CartDrawer />}
    </div>
  );
};

export default PageWrapper;
