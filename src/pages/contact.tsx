import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";

export default function ContactPage() {
  return (
    <>
      <Header />

      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Contact Me
          </h1>

          <p className="text-gray-600 mb-8">
            Hello! My name is <span className="font-semibold">Yasu Hiro Chiba</span>.
            Thank you for visiting my website. If you'd like to get in touch,
            feel free to use the contact information below.
          </p>

          <div className="bg-white border rounded-lg shadow-sm p-6 space-y-4">
            <div>
              <h2 className="text-lg font-semibold"> Name</h2>
              <p className="text-gray-600">Yasu Hiro Chiba</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold"> Email</h2>
              <p className="text-gray-600">yasuhirochiba2005@gmail.com</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold"> Phone</h2>
              <p className="text-gray-600">09686943148</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold"> Location</h2>
              <p className="text-gray-600">Cebu, Philippines</p>
            </div>
          </div>

          <div className="mt-8 rounded-lg bg-blue-50 border border-blue-200 p-6">
            <h2 className="text-xl font-semibold mb-2">Let's Connect!</h2>
            <p className="text-gray-700">
              I'm always open to learning new technologies, collaborating on
              projects, and connecting with fellow developers. Feel free to
              reach out anytime!
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}