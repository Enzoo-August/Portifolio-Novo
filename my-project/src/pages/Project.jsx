import React from "react";

export default function Project() {
  const projects = [
    { name: "Passa Bola", desc: "Plataforma de futebol feminino", link: "#" },
    { name: "AquaPrever", desc: "Monitoramento de enchentes", link: "#" },
    { name: "Upgrade", desc: "E-commerce de acessibilidade", link: "#" },
    { name: "Webify", desc: "Agência de sites personalizados", link: "#" },
  ];

  return (
    <section className="min-h-screen px-6 md:px-10 py-20 bg-gray-100 dark:bg-gray-900 pt-24">
      <h2 className="text-4xl font-bold text-center mb-10">Projetos</h2>
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2">
        {projects.map((p, i) => (
          <div key={i} className="p-6 rounded-xl shadow-sm bg-white dark:bg-gray-800 hover:shadow-md transition">
            <h3 className="text-2xl font-semibold mb-2">{p.name}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{p.desc}</p>
            <a href={p.link} className="text-blue-600 dark:text-blue-400 hover:underline">Ver mais →</a>
          </div>
        ))}
      </div>
    </section>
  );
}
