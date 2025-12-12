import { BarChart3, Database, Sliders, Sparkles } from "lucide-react";
import "./Features.scss";
import useInView from "../../hooks/useInView";

export default function Features() {
    const { ref, inView } = useInView({ threshold: 0.5 });

    return (
        <div className="features" id="features">
            <h3 className="features-title title">Мощные возможности</h3>
            <div className="features-desc desc">
                Всё что нужно для понимания и моделирования вашего
                <br />
                финансового будущего
            </div>
            <div className="features-grid" ref={ref}>
                <div
                    className={`features-grid__item from-left ${
                        inView ? "visible" : ""
                    }`}
                >
                    <div className="features-grid__item-icon">
                        <BarChart3 />
                    </div>
                    <div className="features-grid__item-title">
                        Реальная финансовая симуляция
                    </div>
                    <div className="features-grid__item-desc">
                        Испытайте подлинные рыночные сценарии с расчётами на
                        основе данных исторической доходности.
                    </div>
                </div>
                <div
                    className={`features-grid__item from-right ${
                        inView ? "visible" : ""
                    }`}
                >
                    <div className="features-grid__item-icon">
                        <Database />
                    </div>
                    <div className="features-grid__item-title">
                        Исторические рыночные данные
                    </div>
                    <div className="features-grid__item-desc">
                        Используйте десятилетия истории рынка для
                        прогнозирования реалистичных результатов и трендов
                        инвестиций.
                    </div>
                </div>
                <div
                    className={`features-grid__item from-left ${
                        inView ? "visible" : ""
                    }`}
                >
                    <div className="features-grid__item-icon">
                        <Sliders />
                    </div>
                    <div className="features-grid__item-title">
                        Интерактивные ползунки
                    </div>
                    <div className="features-grid__item-desc">
                        Настраивайте параметры инвестиций в реальном времени и
                        моментально видите изменения портфеля.
                    </div>
                </div>
                <div
                    className={`features-grid__item from-right ${
                        inView ? "visible" : ""
                    }`}
                >
                    <div className="features-grid__item-icon">
                        <Sparkles />
                    </div>
                    <div className="features-grid__item-title">
                        Красивые анимированные графики
                    </div>
                    <div className="features-grid__item-desc">
                        Визуализируйте рост богатства через потрясающие
                        интерактивные визуализации данных.
                    </div>
                </div>
            </div>
        </div>
    );
}
