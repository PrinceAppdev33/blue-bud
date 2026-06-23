import Hero from "../components/home/Hero";
import StatsSection from "../components/home/StatsSection";
import AboutPreview from "../components/home/AboutPreview";
import GalleryPreview from "../components/home/GalleryPreview";

function AcademicsPreview() {
  const programs = [
    { title: 'Primary Education', icon: '📘' },
    { title: 'Middle School', icon: '🎓' },
    { title: 'Senior Secondary', icon: '🏆' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold">Academic Excellence</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A future-focused curriculum designed to develop knowledge, confidence and leadership.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((item) => (
            <div
              key={item.title}
              className="group rounded-3xl border bg-white p-8 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="text-5xl mb-6">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-700 transition-colors">
                {item.title}
              </h3>
              <p className="text-muted-foreground">
                Modern learning methods, experienced faculty and student-centered education.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FacilitiesPreview() {
  const facilities = [
    { name: 'Smart Classes', icon: '🖥️' },
    { name: 'Library', icon: '📚' },
    { name: 'Computer Lab', icon: '💻' },
    { name: 'Sports', icon: '⚽' },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold">World-Class Facilities</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Creating an environment where students learn, explore and grow every day.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facilities.map((item) => (
            <div
              key={item.name}
              className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 text-center"
            >
              <div className="text-6xl mb-5 group-hover:scale-110 transition-transform duration-500">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold">{item.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NoticeBoardPreview() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-4xl font-bold text-center">Notice Board</h2>
        <div className="mt-10 space-y-4">
          {[
            'Admissions Open for 2026-27',
            'Annual Function on 15 July',
            'Summer Vacation Notice',
            'Exam Schedule Released',
          ].map((notice) => (
            <div key={notice} className="border rounded-xl p-4 bg-white">
              {notice}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <StatsSection />
      <AboutPreview />
      <AcademicsPreview />
      <FacilitiesPreview />
      <GalleryPreview />
      <NoticeBoardPreview />
    </>
  );
}