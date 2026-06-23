export default function FacilitiesPage() {
  const facilities = [
    {
      title: "Smart Classrooms",
      description: "Technology-enabled classrooms that make learning interactive and engaging.",
      icon: "🖥️",
    },
    {
      title: "Computer Lab",
      description: "Modern computer labs equipped with the latest software and internet access.",
      icon: "💻",
    },
    {
      title: "Library",
      description: "A well-stocked library that encourages reading and research habits.",
      icon: "📚",
    },
    {
      title: "Sports Ground",
      description: "Spacious sports facilities for physical fitness and team activities.",
      icon: "⚽",
    },
    {
      title: "Science Lab",
      description: "Hands-on experiments and practical learning through advanced lab facilities.",
      icon: "🧪",
    },
    {
      title: "Transport Facility",
      description: "Safe and reliable transportation services for students.",
      icon: "🚌",
    },
  ];

  return (
    <main className="container mx-auto px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold text-center bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
          Facilities
        </h1>

        <p className="text-center text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          We provide modern infrastructure and facilities that support academic excellence, creativity and overall student development.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
          {facilities.map((facility) => (
            <div
              key={facility.title}
              className="group border border-slate-200 rounded-3xl p-8 bg-white shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="w-20 h-20 rounded-2xl bg-blue-50 flex items-center justify-center text-5xl mb-6 group-hover:scale-110 transition-transform duration-500">
                {facility.icon}
              </div>

              <h2 className="text-2xl font-bold mb-3 group-hover:text-blue-700 transition-colors">
                {facility.title}
              </h2>

              <p className="text-muted-foreground leading-7">
                {facility.description}
              </p>
              
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}