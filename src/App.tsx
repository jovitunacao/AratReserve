import {useEffect, useRef} from 'react';
import {BrowserRouter, Route, Routes, useLocation} from 'react-router-dom';
import {PageShell} from '@/src/components/layout/PageShell';
import {HomePage} from '@/src/features/home/HomePage';
import {AboutPage} from '@/src/features/pages/AboutPage';
import {BookingHelpPage} from '@/src/features/pages/BookingHelpPage';
import {ContactPage} from '@/src/features/pages/ContactPage';
import {CustomSolutionsPage} from '@/src/features/pages/CustomSolutionsPage';
import {PrivacyPage} from '@/src/features/pages/PrivacyPage';
import {ProductsPage} from '@/src/features/pages/ProductsPage';
import {TermsPage} from '@/src/features/pages/TermsPage';
import {NotFoundPage} from '@/src/features/placeholders/NotFoundPage';

function RouteFocusAndScroll() {
  const {pathname, hash} = useLocation();
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({behavior: isInitialMount.current ? 'auto' : 'smooth', block: 'start'});
        isInitialMount.current = false;
        return;
      }
    }

    window.scrollTo(0, 0);

    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    const mainElement = document.getElementById('main-content');
    if (mainElement) {
      mainElement.focus({preventScroll: true});
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteFocusAndScroll />
      <PageShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/custom-solutions" element={<CustomSolutionsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/booking-help" element={<BookingHelpPage />} />
          <Route path="/legal/privacy" element={<PrivacyPage />} />
          <Route path="/legal/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageShell>
    </BrowserRouter>
  );
}
