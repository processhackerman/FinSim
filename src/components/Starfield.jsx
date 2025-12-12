import { useEffect, useRef } from "react";

export default function Starfield() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        resize();
        window.addEventListener("resize", resize);

        const stars = [];
        const STAR_COUNT = 150;

        for (let i = 0; i < STAR_COUNT; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2,
                alpha: Math.random(),
                speed: Math.random() * 0.005 + 0.005,
            });
        }

        function createGradient(x, y, radius) {
            const angle = (30 * Math.PI) / 180;

            const x1 = x - Math.cos(angle) * radius;
            const y1 = y - Math.sin(angle) * radius;
            const x2 = x + Math.cos(angle) * radius;
            const y2 = y + Math.sin(angle) * radius;

            const grad = ctx.createLinearGradient(x1, y1, x2, y2);

            grad.addColorStop(0, "rgba(212,175,55,0.15)");
            grad.addColorStop(1, "rgba(120,95,30,0.10)");

            return grad;
        }

        function drawBlurCircles() {
            ctx.filter = "blur(15px)";

            let x = canvas.width * 0.8;
            let y = canvas.height * 0.3;
            ctx.fillStyle = createGradient(x, y, 100);
            ctx.beginPath();
            ctx.arc(x, y, 100, 0, Math.PI * 2);
            ctx.fill();

            x = canvas.width * 0.1;
            y = canvas.height * 0.6;
            ctx.fillStyle = createGradient(x, y, 80);
            ctx.beginPath();
            ctx.arc(x, y, 80, 0, Math.PI * 2);
            ctx.fill();

            ctx.filter = "blur(150px)";
            ctx.fillStyle = "rgba(255, 166, 0, 0.05)";
            ctx.beginPath();
            ctx.arc(
                canvas.width * 0.75,
                canvas.height * 0.5,
                400,
                0,
                Math.PI * 2
            );
            ctx.fill();

            ctx.fillStyle = "rgba(212,175,55,0.05)";
            ctx.beginPath();
            ctx.arc(
                canvas.width * 0.2,
                canvas.height * 0.7,
                230,
                0,
                Math.PI * 2
            );
            ctx.fill();

            ctx.filter = "none";
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            drawBlurCircles();

            stars.forEach((star) => {
                star.alpha += star.speed;
                if (star.alpha <= 0 || star.alpha >= 1) star.speed *= -1;

                ctx.fillStyle = `rgba(255,255,255, ${star.alpha})`;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx.fill();
            });

            requestAnimationFrame(animate);
        }

        animate();

        return () => window.removeEventListener("resize", resize);
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                zIndex: -1,
                background: "#000",
            }}
        />
    );
}
