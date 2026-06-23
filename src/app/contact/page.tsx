export default function ContactPage() {
  return (
    <main className="container mx-auto px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-center">Contact Us</h1>

        <p className="text-center text-muted-foreground mt-4">
          We'd love to hear from you. Get in touch with us.
        </p>

        <div className="grid md:grid-cols-2 gap-10 mt-12">
          <div>
            <h2 className="text-2xl font-semibold mb-6">
              Send a Message
            </h2>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-lg p-3"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full border rounded-lg p-3"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-lg p-3"
              />

              <textarea
                placeholder="Your Message"
                rows={5}
                className="w-full border rounded-lg p-3"
              />

              <button
                type="submit"
                className="px-6 py-3 rounded-lg bg-blue-600 text-white"
              >
                Send Message
              </button>
            </form>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-6">
              Contact Information
            </h2>

            <div className="space-y-4">
              <p>📞 +91 94627 27364</p>
              <p>✉️ info@bluebudsschool.com</p>
              <p>📍 Blue Buds School Campus</p>
            </div>

            <div className="mt-8 rounded-xl overflow-hidden border h-[300px] flex items-center justify-center bg-slate-100">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3539.972181718305!2d94.90327390000002!3d27.4701254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x37409947cc924d8f%3A0xaea57314c3dca5ea!2sBlue%20buds%20School!5e0!3m2!1sen!2sin!4v1782196914162!5m2!1sen!2sin" width="600" height="450"  loading="lazy" ></iframe>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}