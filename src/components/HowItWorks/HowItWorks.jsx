import "./HowItWorks.scss";
import { DollarSign, TrendingUp, LineChart } from "lucide-react";
import useInView from "../../hooks/useInView";

export default function HowItWorks() {
    const { ref, inView } = useInView({ threshold: 0.3 });

    return (
        <div className="how" id="how-it-works">
            <h3 className="how-title title">Как это работает</h3>
            <p className="how-desc desc">
                Три простых шага для понимания вашего финансового потенциала
            </p>

            <div className="how-grid" ref={ref}>
                <div
                    className={`how-grid__item from-left ${
                        inView ? "visible" : ""
                    }`}
                >
                    <div className="how-grid__item-number">01</div>
                    <div className="how-grid__item-icon">
                        <DollarSign />
                    </div>
                    <div className="how-grid__item-title">
                        Выберите начальный капитал
                    </div>
                    <div className="how-grid__item-desc">
                        Установите сумму первоначальных инвестиций и ежемесячных
                        взносов для начала финансового пути.
                    </div>
                </div>
                <div
                    className={`how-grid__item from-center ${
                        inView ? "visible" : ""
                    }`}
                >
                    <div className="how-grid__item-number">02</div>
                    <div className="how-grid__item-icon">
                        <TrendingUp />
                    </div>
                    <div className="how-grid__item-title">
                        Выберите стратегию инвестирования
                    </div>
                    <div className="how-grid__item-desc">
                        Выберите из различных классов активов включая акции,
                        золото, криптовалюту и диверсифицированные портфели.
                    </div>
                </div>
                <div
                    className={`how-grid__item from-right ${
                        inView ? "visible" : ""
                    }`}
                >
                    <div className="how-grid__item-number">03</div>
                    <div className="how-grid__item-icon">
                        <LineChart />
                    </div>
                    <div className="how-grid__item-title">
                        Наблюдайте рост прибыли
                    </div>
                    <div className="how-grid__item-desc">
                        Смотрите интерактивные графики, визуализирующие рост
                        вашего портфеля со временем с учётом сложного процента.
                    </div>
                </div>
            </div>
        </div>
    );
}
