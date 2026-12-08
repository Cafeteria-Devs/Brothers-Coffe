import React from 'react';
import { Link } from 'react-router-dom'

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white text-black font-sans">
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="text-center max-w-md w-full">
          <div className="mb-12">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-black/5 mb-8">
              <svg className="w-12 h-12 text-black/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            
            <h1 className="text-9xl font-black tracking-tighter text-black">
              404
            </h1>
            
            <div className="w-16 h-1 bg-gradient-to-r from-black via-black/50 to-transparent mx-auto my-6"></div>
            
            <h2 className="text-2xl font-light uppercase tracking-widest mb-4 text-black">
              Página não encontrada
            </h2>
            
            <p className="text-base max-w-xs mx-auto mb-10 text-black/60 leading-relaxed">
              O conteúdo que você está procurando não existe ou foi movido para outro endereço.
            </p>
          </div>

          <Link 
            to="/" 
            className="inline-block px-10 py-4 border-2 border-black text-sm font-bold uppercase hover:bg-black hover:text-white transition-colors duration-300 w-full sm:w-auto"
          >
            Voltar ao Início
          </Link>
        </div>

        <div className="mt-16 flex-1 flex items-end justify-center px-4 pb-12">
          <div className="text-center text-xs text-black/30 max-w-sm">
            <p className="mb-2">☕ Que tal um café enquanto navega?</p>
            <p>Brothers Coffee &copy; 2026</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NotFoundPage;
