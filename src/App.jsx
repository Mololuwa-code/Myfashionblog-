import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { ErrorBoundary } from './components/error';
import './App.css';

// Lazy load all pages
const Home = lazy(() => import('./pages/home'));
const PostDetail = lazy(() => import('./pages/pagedetails'));
const NotFound = lazy(() => import('./pages/none'));

function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Suspense fallback={<p>Loading...</p>}>
          <Routes>
            {/* Home Page */}
            <Route path="/" element={<Home />} />

            {/* Blog Post Detail Page */}
            <Route path="/blog/:id" element={<PostDetail />} />

            {/* 404 Page */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
export default App;
