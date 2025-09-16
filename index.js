var typed = new Typed(".text", {
    strings: ["Frontend Developer", "Web Developer" , "App Developer"],
    typeSpeed:80,
    backSpeed:50,
    backDelay:1000,
    loop:true
});


document.addEventListener("DOMContentLoaded", () => {
    const bars = {
        "progress-line-html": "90%",
        "progress-line-css": "100%",
        "progress-line-javascript": "70%",
        "progress-line-react": "50%",
        "progress-line-node": "60%",
        "progress-line-java": "85%",
        "progress-line-python": "80%"
    };

    let hasAnimated = false;

    const animateBars = () => {
        Object.entries(bars).forEach(([className, widthStr]) => {
            const percentValue = parseInt(widthStr);
            const line = document.querySelector(`.${className}`);
            const span = line.querySelector("span");
            const percentEl = line.querySelector(".percent");

            if (span && percentEl) {
                // Animate width
                span.style.width = widthStr;

                // Animate percentage number
                let count = 0;
                const interval = setInterval(() => {
                    if (count >= percentValue) {
                        clearInterval(interval);
                    } else {
                        count++;
                        percentEl.textContent = `${count}%`;
                    }
                }, 20); // Adjust speed here
            }
        });
    };

    const observer = new IntersectionObserver((entries, observerInstance) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                animateBars();
                hasAnimated = true;
                observerInstance.disconnect();
            }
        });
    }, {
        threshold: 0.3
    });

    const targetElement = document.getElementById('skills');
    if (targetElement) {
        observer.observe(targetElement);
    }
});
