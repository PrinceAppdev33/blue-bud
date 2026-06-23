export default function NoticeBoardPage() {
  const notices = [
    "Admissions Open for 2026-27",
    "Annual Function on 15 July",
    "Summer Vacation Notice",
    "Exam Schedule Released",
  ];

  return (
    <main className="container mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold">Notice Board</h1>

      <div className="mt-10 space-y-4 max-w-3xl">
        {notices.map((notice) => (
          <div
            key={notice}
            className="rounded-xl border p-5 shadow-sm hover:shadow-md transition"
          >
            {notice}
          </div>
        ))}
      </div>
    </main>
  );
}