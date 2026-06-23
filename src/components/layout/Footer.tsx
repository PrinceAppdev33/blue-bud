import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold">BLUE BUDS SCHOOL</h3>
            <p className="mt-3 text-slate-300">
              Empowering students through quality education, innovation and holistic development.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2 text-slate-300">
              <Link href="/about">About Us</Link>
              <Link href="/admissions">Admissions</Link>
              <Link href="/academics">Academics</Link>
              <Link href="/contact">Contact Us</Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-slate-300">
              <p>📞 +91 94627 27364</p>
              <p>✉️ info@bluebudsschool.com</p>
              <p>📍 Blue Buds School Campus</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-6 text-center text-slate-400">
          © 2026 Blue Buds School. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}