import React, { useEffect, useRef, useState } from "react";

interface LazySectionProps {
    children: React.ReactNode;
    /**
     * Optional min height placeholder to reduce layout shift while content loads.
     * Use a conservative value; if omitted, no explicit height is reserved.
     */
    minHeight?: number | string;
    /**
     * How early to start loading before the section enters the viewport.
     * Accepts any valid rootMargin value for IntersectionObserver.
     */
    rootMargin?: string;
}

const LazySection: React.FC<LazySectionProps> = ({ children, minHeight, rootMargin = "200px" }) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [isVisible, setIsVisible] = useState<boolean>(false);

    useEffect(() => {
        if (isVisible) return;
        const element = containerRef.current;
        if (!element || typeof IntersectionObserver === "undefined") {
            // Fallback: render immediately if IO not available
            setIsVisible(true);
            return;
        }
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        observer.disconnect();
                    }
                });
            },
            { root: null, rootMargin, threshold: 0.01 }
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, [isVisible, rootMargin]);

    return (
        <div ref={containerRef} style={minHeight ? { minHeight } : undefined}>
            {isVisible ? children : null}
        </div>
    );
};

export default LazySection;


