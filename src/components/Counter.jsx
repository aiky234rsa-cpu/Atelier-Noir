import { useState, useEffect, useRef } from "react";

function Counter({ target }) {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    const counterRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },{
                threshold: 0.5
            }
        );

        if (counterRef.current) {
            observer.observe(counterRef.current);
        }

        return () => observer.disconnect();
    },[]);

    useEffect(() => {
        if (!isVisible) return;

        let start = 0;
        const increment = target / (2000/16);

        const timer = setInterval(() => {
            start += increment;

            if (start >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    },[isVisible,target]);

    return(
        <span ref={counterRef}>
            {String(count).padStart(2,'0')}
        </span>
    )
}

export default Counter