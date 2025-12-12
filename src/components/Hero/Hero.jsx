import useInView from "../../hooks/useInView";
import "./Hero.scss";
import { Sparkle, ArrowDown } from "lucide-react";
import scrollToId from "../../utils";

export default function Hero() {
    const { ref, inView } = useInView({ threshold: 0.3 });

    return (
        <div className="hero" ref={ref}>
            <div className="hero-label">
                <Sparkle />
                <p>Образовательная финансовая платформа</p>
            </div>
            <div className={`hero-title ${inView ? "visible" : ""}`}>
                Моделируйте своё
                <br />
                финансовое будущее
            </div>
            <div className={`hero-desc ${inView ? "visible" : ""}`}>
                Исследуйте силу сложного процента и разумного инвестирования.
                <br />
                Интерактивные симуляции на основе реальных рыночных данных
                помогут
                <br />
                понять, как ваши деньги могут расти со временем при регулярных
                взносах.
            </div>
            <div className={`hero-buttons ${inView ? "visible" : ""}`}>
                <button
                    className="hero-button"
                    type="button"
                    onClick={() => {
                        scrollToId("try-simulation");
                    }}
                >
                    Начать симуляцию
                </button>
                <button
                    className="hero-button button-transparent"
                    type="button"
                    onClick={() => {
                        scrollToId("education");
                    }}
                >
                    Узнать больше
                </button>
            </div>
            <div className="hero-arrow">
                <ArrowDown />
            </div>
            <div className="divider"></div>
        </div>
    );
}
