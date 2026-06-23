

import Image from "next/image";
import Link from "next/link";

export default function GalleryPreview() {
  const images = [
    "/images/gallery/gallery1.jpg",
    "/images/gallery/gallery2.jpg",
    "/images/gallery/gallery3.jpg",
    "/images/gallery/gallery4.jpg",
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-4xl font-bold">Gallery Highlights</h2>
            <p className="text-muted-foreground mt-2">
              Explore moments from academics, sports and school events.
            </p>
          </div>

          <Link
            href="/gallery"
            className="hidden md:block px-5 py-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            View Gallery
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((src, index) => (
            <div
              key={index}
              className="group relative h-72 overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500"
            >
              <Image
                src={src}
                alt={`Gallery ${index + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />

              <div className="absolute bottom-0 left-0 right-0 p-4 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="font-semibold text-lg">
                  School Activity {index + 1}
                </h3>
                <p className="text-sm text-white/80">
                  Click gallery to explore more moments.
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link
            href="/gallery"
            className="inline-block px-5 py-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}