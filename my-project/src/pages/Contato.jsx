import React from "react";

export default function Contato() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 pt-14">
      <h2 className="text-4xl font-bold mb-6">Entre em Contato</h2>
      <p className="mb-3 text-gray-700 dark:text-gray-300">
        📩 Email: <a className="text-blue-600" href="mailto:seuemail@email.com">seuemail@email.com</a>
      </p>
      <p className="mb-3 text-gray-700 dark:text-gray-300">
        💼 LinkedIn: <a className="text-blue-600" target="_blank" href="https://linkedin.com/in/seulink">linkedin.com/in/seulink</a>
      </p>
      <p className="text-gray-700 dark:text-gray-300">
        💻 GitHub: <a className="text-blue-600" target="_blank" href="https://github.com/seugithub">github.com/seugithub</a>
      </p>
    </section>
  );
}
