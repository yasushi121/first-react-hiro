import profile from "@/assets/profile.png";

import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { Card } from "@/components/ui/card";

export default function HomePage() {
  return (
    <>
      <Header />

      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Profile */}
          <div className="flex flex-col items-center text-center mb-10">
            <img
              src={profile}
              alt="Yasu Hiro Chiba"
              className="w-48 h-48 rounded-full object-cover border-4 border-gray-200 shadow-lg"
            />

            <h1 className="mt-6 text-4xl font-bold text-gray-900">
              Welcome to My Portfolio
            </h1>

            <p className="mt-4 text-lg text-gray-600">
              Hi! I'm <span className="font-semibold">Yasu Hiro Chiba</span>, a
              student who enjoys learning new technologies and building web
              applications.
            </p>

            <p className="mt-2 text-gray-500 max-w-3xl">
              Outside of programming, I like staying active, learning new
              things, and spending my free time doing hobbies that help me grow
              both physically and mentally.
            </p>
          </div>

          {/* Hobbies */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card
              title="🏀 Playing Basketball"
              description="Basketball keeps me active. I enjoy playing with friends whenever I have free time."
              buttonLabel="More Info"
              buttonVariant="secondary"
            />

            <Card
              title="🏊 Swimming"
              description="Swimming helps me stay healthy and relaxes me after a busy day. It's one of my favorite ways to spend my time."
              buttonLabel="More Info"
              buttonVariant="secondary"
            />

            <Card
              title="📚 Reading Books"
              description="I enjoy reading books because they help me gain new knowledge, improve my vocabulary, and explore different ideas and perspectives."
              buttonLabel="More Info"
              buttonVariant="secondary"
            />
          </div>

          {/* About Me */}
          <div className="mt-12 bg-gray-50 border rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">A Little More About Me</h2>

            <p className="text-gray-600 leading-7">
              I am passionate about improving my programming skills and creating
              clean, responsive, and user-friendly web applications. I enjoy
              learning new technologies, solving problems, and continuously
              challenging myself through personal projects and school
              activities.
            </p>

            <p className="mt-4 text-gray-600 leading-7">
              My goal is to become a skilled developer who can build
              applications that make everyday tasks easier and provide great
              user experiences. I believe that continuous learning,
              determination, and creativity are the keys to becoming a better
              programmer every day.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}