import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export default function AboutPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-medium mb-4">
            About Our School
          </span>

          <h2 className="text-5xl font-bold leading-tight">
            Building Future Leaders Through Quality Education
          </h2>

          <p className="mt-6 text-lg text-muted-foreground leading-8">
            Blue Buds School is committed to nurturing young minds through
            academic excellence, innovation, discipline and holistic
            development. We create a safe and inspiring environment where
            students grow into confident and responsible individuals.
          </p>

          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="text-center rounded-2xl bg-slate-50 p-4">
              <h3 className="text-3xl font-bold text-blue-700">1500+</h3>
              <p className="text-sm text-muted-foreground">Students</p>
            </div>

            <div className="text-center rounded-2xl bg-slate-50 p-4">
              <h3 className="text-3xl font-bold text-blue-700">50+</h3>
              <p className="text-sm text-muted-foreground">Teachers</p>
            </div>

            <div className="text-center rounded-2xl bg-slate-50 p-4">
              <h3 className="text-3xl font-bold text-blue-700">20+</h3>
              <p className="text-sm text-muted-foreground">Years</p>
            </div>
          </div>

          <Button asChild className="mt-8 rounded-full px-8">
            <Link href="/about">Discover More</Link>
          </Button>
        </div>

        <div className="relative h-[450px] overflow-hidden rounded-3xl shadow-2xl">
          <Image
            src="/images/gallery/gallery1.jpg"
            alt="Blue Buds School"
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>
    </section>
  );
}