import { useEffect } from "react";
import Aos from "aos";
import "aos/dist/aos.css";

function GynaecologistProduct() {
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
              src="/images/pills.png"
              alt="Gynaecology Product"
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
              <span className="text-pink-600">GYNAECO</span>
              <span className="text-blue-900">CARE</span>
            </h1>

            <p className="font-medium text-gray-500">
              A supportive formulation designed for women’s wellness, hormonal
              balance, and overall reproductive health.
            </p>

            <div className="my-4">
              <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
              <ul className="list-disc list-inside space-y-1">
                <li>Hormonal imbalance support</li>
                <li>PMS and menstrual regulation</li>
                <li>Improves reproductive wellness</li>
              </ul>
            </div>

            <div className="collapse collapse-plus bg-gray-100 border border-color2">
              <input type="radio" name="gynae-accordion-1" />
              <div className="collapse-title text-md font-oswald font-semibold">
                Ingredients contain (per serving)
              </div>

              <div className="collapse-content">
                <ul className="list-disc ps-4 space-y-1">
                  <li>Folic Acid</li>
                  <li>Vitamin D3</li>
                  <li>Iron (Ferrous Fumarate)</li>
                  <li>Calcium Citrate</li>
                  <li>Vitamin B Complex</li>
                  <li>Zinc</li>
                  <li>Magnesium</li>
                  <li>Omega-3 DHA</li>
                </ul>
              </div>
            </div>

            <div className="my-4">
              <h2 className="font-medium text-xl font-oswald mb-2">
                Recommended Dose
              </h2>
              <p>
                1 tablet or 10ml syrup daily after meals or as directed by a
                Gynaecologist.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default GynaecologistProduct;
