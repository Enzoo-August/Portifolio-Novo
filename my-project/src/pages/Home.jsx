import React from "react";

export default function Home() {
  return (
    <section className="min-h-screen flex items-center justify-center text-center px-6 pt-14 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-3xl">
        <h2 className="text-5xl font-extrabold tracking-tight mb-4">
          Olá, eu sou <span className="text-blue-600 dark:text-blue-400">Enzo Augusto</span>
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
          Desenvolvedor de Software & Empreendedor. Crio soluções digitais que conectam tecnologia e pessoas.
        </p>
        <a
          href="/projects"
          className="inline-block px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition shadow"
        >
          🚀 Veja meus projetos
        </a>
      </div>
    </section>
  );
}
