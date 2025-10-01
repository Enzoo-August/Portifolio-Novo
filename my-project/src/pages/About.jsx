import React from "react";

export default function About() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 pt-14">
      <h2 className="text-4xl font-bold mb-4">Sobre Mim</h2>
      <p className="max-w-2xl text-lg text-gray-700 dark:text-gray-300 text-center">
        Estudante de Engenharia de Software (FIAP) e empreendedor. Experiência com React, Tailwind, Firebase e IoT.
        Projetos: <b>Passa Bola</b>, <b>AquaPrever</b>, <b>Upgrade</b> e <b>Webify</b>.
      </p>
    </section>
  );
}
