export default function AcademicsPage() {
  const programs = [
    {
      title: "Primary Education",
      description:
        "Strong foundation in language, mathematics, science and creative learning.",
    },
    {
      title: "Middle School",
      description:
        "Interactive learning with focus on critical thinking and skill development.",
    },
    {
      title: "Secondary Education",
      description:
        "Comprehensive curriculum designed to prepare students for future challenges.",
    },
    {
      title: "Senior Secondary",
      description:
        "Advanced academic programs with career-focused guidance and mentorship.",
    },
  ];

  return (
    <main className="container mx-auto px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-center">Academics</h1>

        <p className="text-center text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          Our academic program is designed to nurture curiosity, creativity,
          leadership and lifelong learning through a student-centered approach.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-14">
          {programs.map((program) => (
            <div
              key={program.title}
              className="border rounded-xl p-8 shadow-sm hover:shadow-lg transition"
            >
              <h2 className="text-2xl font-semibold mb-4">
                {program.title}
              </h2>

              <p className="text-muted-foreground leading-7">
                {program.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 border rounded-xl p-8 shadow-sm">
          <h2 className="text-3xl font-semibold mb-4">
            Teaching Methodology
          </h2>

          <p className="text-muted-foreground leading-7">
            We combine modern teaching techniques, practical learning,
            technology-enabled classrooms and continuous assessment to ensure
            holistic student development.
          </p>
        </div>
      </div>
    </main>
  );
}