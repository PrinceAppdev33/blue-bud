export default function AboutPage() {
  return (
    <main className="container mx-auto px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold text-center">About Us</h1>

        <p className="mt-6 text-center text-lg text-muted-foreground">
          Blue Buds School is committed to academic excellence, character development and holistic growth.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <div className="border rounded-xl p-6 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p className="text-muted-foreground">
              To provide quality education that nurtures creativity, critical thinking, leadership and lifelong learning.
            </p>
          </div>

          <div className="border rounded-xl p-6 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Our Vision</h2>
            <p className="text-muted-foreground">
              To develop confident, responsible and globally aware citizens who contribute positively to society.
            </p>
          </div>
        </div>

        <div className="mt-16 border rounded-xl p-8 shadow-sm">
          <h2 className="text-3xl font-semibold mb-4">Principal's Message</h2>
          <p className="text-muted-foreground leading-7">
            At Blue Buds School, we believe every child has unique potential. Our goal is to create a safe, inspiring and supportive environment where students can achieve academic success while developing strong values and life skills.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          <div className="border rounded-xl p-6 text-center">
            <h3 className="text-3xl font-bold text-blue-600">1500+</h3>
            <p>Students</p>
          </div>

          <div className="border rounded-xl p-6 text-center">
            <h3 className="text-3xl font-bold text-blue-600">50+</h3>
            <p>Teachers</p>
          </div>

          <div className="border rounded-xl p-6 text-center">
            <h3 className="text-3xl font-bold text-blue-600">20+</h3>
            <p>Years Experience</p>
          </div>

          <div className="border rounded-xl p-6 text-center">
            <h3 className="text-3xl font-bold text-blue-600">100%</h3>
            <p>Commitment</p>
          </div>
        </div>
      </div>
    </main>
  );
}