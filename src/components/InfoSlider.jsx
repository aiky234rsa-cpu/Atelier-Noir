import { useState } from "react";

import "./InfoSlider.css";

function InfoSlider({displays}) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        if (currentIndex === displays.length - 1) {
            setCurrentIndex(0);
        } else {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const prevSlide = () => {
        if (currentIndex === 0) {
            setCurrentIndex(displays.length - 1);
        } else {
            setCurrentIndex(currentIndex - 1);
        }
    };

    return(
        <div className="slider-container">
            <div className="slider-window">
                <div 
                    className="slider-track"
                    style={{
                        transform: `translateX(-${currentIndex * 100}%)`
                    }}
                >
                    {displays.map((display,index) => (
                        <div className="slider-item" key={index}>
                            <div className="image-container mb-2">
                                <img src={display.image} alt={display.title} className="w-100" />
                            </div>
                            <div className="d-flex justify-content-between align-items-center">
                                <h3 className="a-graphite">{String(index + 1).padStart(2,'0')} - {display.title}</h3>
                                <p className="a-graphite">{display.year}</p>
                            </div>
                            <p className="a-charcoal">{display.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="d-flex justify-content-between px-1">
                <h4 className="a-charcoal" style={{cursor:"pointer"}} onClick={prevSlide}><i className="bi bi-arrow-left-circle"></i></h4>
                <h4 className="a-charcoal" style={{cursor:"pointer"}} onClick={nextSlide}><i className="bi bi-arrow-right-circle"></i></h4>
            </div>
        </div>
    );
}

export default InfoSlider