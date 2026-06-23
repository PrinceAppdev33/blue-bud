export default function AdmissionsPage() {
  return (
    <main className="container mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold text-center">Admissions</h1>

      <p className="text-center text-muted-foreground mt-4 max-w-2xl mx-auto">
        Join Blue Buds School and become part of a community dedicated to academic excellence and holistic development.
      </p>

      <div className="grid lg:grid-cols-2 gap-10 mt-12">
        <div>
          <h2 className="text-2xl font-semibold mb-6">Admission Process</h2>

          <div className="space-y-4">
            <div className="border rounded-xl p-5">
              Step 1: Fill Admission Form
            </div>

            <div className="border rounded-xl p-5">
              Step 2: Document Verification
            </div>

            <div className="border rounded-xl p-5">
              Step 3: Admission Confirmation
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">Apply Now</h2>

          <form className="space-y-4 border rounded-xl p-6 shadow-sm">
            <input
              type="text"
              placeholder="Student Name"
              className="w-full border rounded-lg p-3"
            />

            <input
              type="text"
              placeholder="Parent Name"
              className="w-full border rounded-lg p-3"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border rounded-lg p-3"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border rounded-lg p-3"
            />

            <select className="w-full border rounded-lg p-3">
              <option>Select Class</option>
              <option>Nursery</option>
              <option>LKG</option>
              <option>UKG</option>
              <option>Class 1</option>
              <option>Class 2</option>
              <option>Class 3</option>
              <option>Class 4</option>
              <option>Class 5</option>
            </select>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg"
            >
              Submit Application
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}