import useInView from "../../hooks/useInView";
import "./AboutProject.scss";
import { Target, CheckCircle2, Code2 } from "lucide-react";

export default function AboutProject() {
    const { ref, inView } = useInView({ threshold: 0.3 });

    return (
        <div className="about">
            <h3 className="about-title title">О проекте</h3>
            <div className="about-desc desc">
                Образовательная платформа для изучения финансовых концепций
            </div>

            <div className="about-grid" ref={ref}>
                <div
                    className={`about-grid__item item from-left ${
                        inView ? "visible" : ""
                    }`}
                >
                    <div className="item-icon">
                        <Target />
                    </div>
                    <div className="item-title">Цель проекта</div>
                    <div className="item-desc">
                        Создать интерактивный образовательный инструмент,
                        помогающий студентам понять принципы инвестирования и
                        сложного процента через реальные симуляции.
                    </div>
                </div>
                <div
                    className={`about-grid__item item from-center ${
                        inView ? "visible" : ""
                    }`}
                >
                    <div className="item-icon">
                        <CheckCircle2 />
                    </div>
                    <div className="item-title">Ключевые задачи</div>
                    <div className="item-desc">
                        <ul>
                            <li>Визуализация эффектов сложного процента</li>
                            <li>Сравнение различных классов активов</li>
                            <li>Обеспечение финансового образования</li>
                        </ul>
                    </div>
                </div>
                <div
                    className={`about-grid__item item from-right ${
                        inView ? "visible" : ""
                    }`}
                >
                    <div className="item-icon">
                        <Code2 />
                    </div>
                    <div className="item-title">Технологический стек</div>
                    <div className="item-desc">
                        <ul>
                            <li>React и JavaScript</li>
                            <li>Scss</li>
                            <li>Reaharts (графики / диаграммы)</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div
                className={`about-full from-center ${inView ? "visible" : ""}`}
            >
                <strong>FinSim</strong> — это образовательный финансовый
                симулятор, созданный для школьного проекта. Он объединяет
                современные <strong>веб-технологии</strong> с
                <strong>финансовой математикой</strong> для создания
                интерактивного учебного опыта. Платформа использует исторические
                рыночные данные и проверенные финансовые формулы для генерации
                реалистичных прогнозов, помогая студентам визуализировать, как
                их деньги могут расти со временем при различных инвестиционных
                стратегиях. Все расчёты выполняются в реальном времени,
                предоставляя мгновенную обратную связь о том, как различные
                параметры влияют на долгосрочное{" "}
                <strong>накопление богатства</strong>.
            </div>
        </div>
    );
}
