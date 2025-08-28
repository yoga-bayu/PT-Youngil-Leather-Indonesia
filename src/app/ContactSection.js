"use client";

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen flex items-center justify-center bg-gray-50 px-6 py-16">
      <div className="max-w-6xl w-full bg-white shadow-lg rounded-2xl p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* MAP SECTION */}
          <div className="w-full h-80 md:h-full rounded-xl overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.4901593560194!2d106.42737717353252!3d-6.198878960724097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e420718621c65a7%3A0x8bd4dde78f1b1e2a!2sPT.%20Youngil%20Leather%20Indonesia!5e0!3m2!1sid!2sid!4v1756409827305!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* CONTACT INFO */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Contact</h1>

            <div className="space-y-4 text-gray-700">
              <div>
                <p className="font-semibold text-lg">Mr. H.C. Yoon</p>
              </div>

              <div>
                <p className="font-semibold">Email</p>
                <p className="text-blue-600">hcyoon@youngilco.com</p>
              </div>

              <div>
                <p className="font-semibold">Site Address</p>
                <p>
                  Graha Balaraja Industrial Estate Kavling E3 & E5,
                  <br />
                  Desa Sukamurni, Kec. Balaraja, Kab. Tangerang,
                  <br />
                  Prov. Banten, Indonesia
                </p>
              </div>

              <div>
                <p className="font-semibold">Continuously Certified Since</p>
                <p>18 May 2011</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
