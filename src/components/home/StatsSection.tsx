export default function StatsSection() {
    const stats = [
      { title: "1500+", value: "Students" },
      { title: "50+", value: "Teachers" },
      { title: "20+", value: "Years Experience" },
      { title: "100%", value: "Result Excellence" },
    ];
  
    return (
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-6">
            {stats.map((item) => (
              <div
                key={item.value}
                className="rounded-xl border p-6 text-center"
              >
                <h2 className="text-4xl font-bold text-blue-700">
                  {item.title}
                </h2>
  
                <p className="mt-2 text-muted-foreground">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }