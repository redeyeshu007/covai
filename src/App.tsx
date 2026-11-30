import { useState } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from '@/routes';
import { ExactSvgPreloader } from '@/components/ExactSvgPreloader';

export function App() {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <>
      {showPreloader && <ExactSvgPreloader onComplete={() => setShowPreloader(false)} />}
      <div
        className={`transition-all duration-700 ease-out ${
          showPreloader ? 'opacity-90 blur-[0.5px] pointer-events-none' : 'opacity-100 blur-none'
        }`}
      >
        <RouterProvider router={router} />
      </div>
    </>
  );
}

export default App;
