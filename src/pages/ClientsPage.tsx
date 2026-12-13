import React, { useMemo } from 'react';
import { ExternalLink } from 'lucide-react';
import InfiniteMenu from '@/components/InfiniteMenu';
import { clientsData } from '@/data/clients';

function checkWebGL2Support(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      canvas.getContext('webgl2', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: true,
      })
    );
  } catch {
    return false;
  }
}

export const ClientsPage: React.FC = () => {
  const webgl2Supported = useMemo(() => checkWebGL2Support(), []);

  return (
    <div className="w-full flex flex-col bg-[#A80F18] overflow-x-clip">
      <h1 className="sr-only">Our Valued Clients</h1>

      {/* Interactive InfiniteMenu 3D Client Logo Sphere */}
      <section
        aria-label="Interactive Client Logo Showcase"
        className="w-full bg-[#A80F18] text-white"
      >
        {webgl2Supported ? (
          <div className="relative w-full h-[500px] sm:h-[600px] lg:h-[680px]">
            <InfiniteMenu
              items={clientsData}
              count={160}
              tileSize={0.55}
              roundness={0.2}
              zoom={1.15}
              pullBack={1}
              stretch={0.6}
              inertia={0.6}
              autoplay={3}
              grayscale={false}
              dim={0.15}
              intro
              showInfo
              theme="dark"
              accentColor="#D71920"
              backgroundColor="#A80F18"
            />
          </div>
        ) : (
          /* Clean static gallery fallback when WebGL2 is unavailable */
          <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-12">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
              {clientsData.map((client, idx) => (
                <article
                  key={client.image || idx}
                  className="rounded-xl bg-[#830B13]/85 border border-white/15 p-4 flex flex-col items-center text-center"
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-white p-2 flex items-center justify-center mb-3 overflow-hidden">
                    <img
                      src={client.image}
                      alt={client.title || `Client ${idx + 1}`}
                      className="w-full h-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  {client.title && (
                    <h2 className="text-sm font-bold text-white font-sans">{client.title}</h2>
                  )}
                  {client.description && (
                    <p className="mt-1 text-xs text-white/75 leading-relaxed font-sans line-clamp-2">
                      {client.description}
                    </p>
                  )}
                  {client.link && (
                    <a
                      href={client.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#FDE68A] hover:text-white"
                    >
                      <span>Visit</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default ClientsPage;
