import { useEffect } from "react";
import Aos from "aos";
import "aos/dist/aos.css";

function NeurologyProduct() {
  useEffect(() => {
    Aos.init();
  }, []);

  return (
    <>
      <section className="bg-[url('/images/product-bg.svg')] bg-cover">
        <div className="customContainer pt-16 pb-8 lg:pt-28 lg:pb-16 md:pt-24 md:pb-12
                        grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center gap-10">

          {/* Product Image */}
          <div
            className="h-[360px] w-full scale-90 pr-4"
            data-aos="fade-right"
            data-aos-delay="300"
            data-aos-duration="800"
            data-aos-once
          >
            <img
              src="/images/neuro.webp"
              alt="Neurology Product"
              className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]"
            />
          </div>

          {/* Product Content */}
          <div
            data-aos="fade-right"
            data-aos-delay="600"
            data-aos-duration="1000"
            data-aos-once
          >
            <h1 className="font-oswald font-semibold text-4xl mb-2">
              <span className="text-purple-700">NEURO</span>
              <span className="text-blue-900">CARE</span>
            </h1>

            <p className="font-medium text-gray-500">
              A specialized formulation designed to support brain health, nerve
              function, and cognitive performance.
            </p>

            {/* Indications */}
            <div className="my-4">
              <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
              <ul className="list-disc list-inside space-y-1">
                <li>Improves cognitive function</li>
                <li>Supports nerve health</li>
                <li>Helps relieve neuropathic weakness</li>
              </ul>
            </div>

            {/* Ingredients – Collapsible */}
            <div className="collapse collapse-plus bg-gray-100 border border-color2">
              <input type="radio" name="neuro-accordion-1" />
              <div className="collapse-title text-md font-oswald font-semibold">
                Ingredients contain (per serving)
              </div>

              <div className="collapse-content">
                <ul className="list-disc ps-4 space-y-1">
                  <li>Vitamin B1</li>
                  <li>Vitamin B6</li>
                  <li>Vitamin B12</li>
                  <li>Omega-3 DHA</li>
                  <li>Magnesium</li>
                  <li>Alpha Lipoic Acid</li>
                  <li>Folic Acid</li>
                </ul>
              </div>
            </div>

            {/* Recommended Dose */}
            <div className="my-4">
              <h2 className="font-medium text-xl font-oswald mb-2">
                Recommended Dose
              </h2>
              <p>1 tablet or 5ml–10ml syrup daily or as directed by a neurologist.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default NeurologyProduct;
