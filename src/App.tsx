import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Cursor } from './components/ui/Cursor';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { Landing } from './pages/Landing';

const Admin = lazy(() => import('./pages/Admin').then(m => ({ default: m.Admin })));

export default function App() {
  return (
    <BrowserRouter>
      <Cursor />
      <ScrollProgress />
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/admin"
          element={
            <Suspense fallback={<div className="min-h-dvh bg-[var(--color-bg)]" />}>
              <Admin />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
