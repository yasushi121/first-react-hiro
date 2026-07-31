import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";

export default function AboutPage() {
  return (
    <>
      <Header />

      <main className="flex-1">
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            About Me
          </h1>

          <p className="text-gray-600 leading-7 mb-8">
            Welcome to my very first React project! This project is built with React, TypeScript,
            Vite, and Tailwind CSS. It demonstrates a modern frontend
            application with reusable components and clean navigation.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="border rounded-lg p-6 shadow-sm hover:shadow-md transition">
              <h2 className="text-xl font-semibold mb-2"> Fast</h2>
              <p className="text-gray-600">
                Powered by Vite for lightning-fast development and optimized
                production builds.
              </p>
            </div>

            <div className="border rounded-lg p-6 shadow-sm hover:shadow-md transition">
              <h2 className="text-xl font-semibold mb-2"> Modern</h2>
              <p className="text-gray-600">
                Built with React and TypeScript to create scalable and
                maintainable applications.
              </p>
            </div>

            <div className="border rounded-lg p-6 shadow-sm hover:shadow-md transition">
              <h2 className="text-xl font-semibold mb-2"> Stylish</h2>
              <p className="text-gray-600">
                Tailwind CSS makes it easy to build responsive and beautiful
                user interfaces.
              </p>
            </div>
          </div>

          <div className="mt-10 bg-gray-50 rounded-lg p-6 border">
            <h2 className="text-2xl font-semibold mb-3">My Mission</h2>
            <p className="text-gray-600 leading-7">
              My mission is to build simple, clean, and responsive web
              applications while following best practices in modern frontend
              development. This page serves as an example of a reusable layout
              using shared Header and Footer components.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}