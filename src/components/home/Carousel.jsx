import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

export default function Carousel({ children: slides }) {
    const [curr, setCurr] = useState(0);

    // const prev = () => {
    //     setCurr((curr) => (curr == 0 ? slides.length - 1 : curr - 1));
    // }
    useEffect(() => {
        const timer = setInterval(() => {
            setCurr((curr) => (curr == slides.length - 1 ? 0 : curr + 1));
        }, 5000);
        return () => clearInterval(timer);
    }, [slides.length]);
    return (
        <div className="overflow-hidden relative">
            <div className="flex transition-transform ease-[var(--ease-in-out)] duration-700"
                style={{ transform: `translateX(-${curr * 100}% )` }}>{slides}</div>
        </div>
    );
}

Carousel.propTypes = {
    children: PropTypes.node.isRequired,
};