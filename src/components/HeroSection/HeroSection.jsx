import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';

function HeroSection() {
    const options = {
        type: 'fade',
        rewind: true,
        width: '100%',
        gap: '0rem',
        arrows: true,
        autoplay: true,
        interval: 4000,
        lazyLoad: true,
        pauseOnHover: false,
        pagination: false,
        breakpoints: {
            768: {
                height: 600,
            },
            1024: {
                height: 700,
            },
        },
    }

    return (
        <>
            <div>
                <Splide options={options} aria-label="Homepage Slider">
                    <SplideSlide>
                        <div className='h-full relative'>
                            <img className='h-full w-full object-cover' src='/images/slider-1.jpg' alt="Image 1" />
                     
                        </div>
                    </SplideSlide>
                    <SplideSlide>
                        <div className='h-full relative'>
                            <img className='h-full w-full object-cover' src='/images/slider-2.jpg' loading='lazy' alt="Image 2" />
                      
                        </div>
                    </SplideSlide>
                    <SplideSlide>
                        <div className='h-full relative'>
                            <img className='h-full w-full object-cover' src='/images/slider-3.jpg' loading='lazy' alt="Image 3" />
                       
                        </div>
                    </SplideSlide>
                </Splide>
            </div>
        </>
    )
}

export default HeroSection


