import React from 'react';
import { Link } from 'react-router-dom'

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white text-black font-sans">
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="text-center max-w-lg w-full">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-black/5 mb-6">
              <svg className="w-8 h-8 text-black/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            
            <h1 className="text-8xl sm:text-9xl font-black tracking-tighter text-black leading-none">
              404
            </h1>
            
            <div className="w-12 h-0.5 bg-black mx-auto mt-4 mb-6"></div>
            
            <h2 className="text-xl sm:text-2xl font-light uppercase tracking-wider mb-4 text-black">
              Página não encontrada
            </h2>
            
            <p className="text-sm sm:text-base max-w-md mx-auto text-black/50 leading-relaxed">
              O conteúdo que você procura não existe ou foi movido.
            </p>
          </div>

          <Link 
            to="/" 
            className="inline-block px-8 py-3 border-2 border-black text-sm font-bold uppercase hover:bg-black hover:text-white transition-colors duration-300"
          >
            Voltar ao Início
          </Link>
        </div>

        <div className="mt-auto py-10 px-4">
          <p className="text-xs text-black/30 text-center">Brothers Coffee &copy; 2026</p>
        </div>
      </main>
    </div>
  );
};

export default NotFoundPage;
