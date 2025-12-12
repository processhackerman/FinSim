import useInView from "../../hooks/useInView";
import "./Education.scss";
import { TrendingUp, PieChart, Shield, Activity } from "lucide-react";

export default function Education() {
    const { ref, inView } = useInView({ threshold: 0.3 });

    return (
        <div className="education" id="education">
            <h3 className="education-title title">Финансовое образование</h3>
            <div className="education-desc desc">
                Освойте основные концепции для принятия обоснованных
                <br />
                инвестиционных решений
            </div>

            <div className="education-grid" ref={ref}>
                <div
                    className={`education-grid__item ${
                        inView ? "visible" : ""
                    }`}
                >
                    <div className="education-grid__item-icon">
                        <TrendingUp />
                    </div>
                    <div className="education-grid__item-title">
                        Что такое сложный процент?
                    </div>
                    <div className="education-grid__item-desc">
                        Сложный процент — это «процент на процент»: проценты
                        начисляются не только на начальную сумму вклада
                        (основной капитал), но и на уже накопленные проценты за
                        предыдущие периоды, что приводит к ускоренному росту
                        капитала, подобно снежному кому. Этот механизм,
                        известный как капитализация, увеличивает вашу базу для
                        доходности с каждым периодом, делая его очень выгодным
                        для долгосрочных сбережений и инвестиций.
                    </div>
                </div>
                <div
                    className={`education-grid__item ${
                        inView ? "visible" : ""
                    }`}
                >
                    <div className="education-grid__item-icon">
                        <PieChart />
                    </div>
                    <div className="education-grid__item-title">
                        Что такое индексный фонд?
                    </div>
                    <div className="education-grid__item-desc">
                        Индексный фонд — это инвестиционный фонд, который
                        пассивно копирует структуру и динамику определенного
                        рыночного индекса (например, S&P 500), покупая те же
                        акции или облигации в той же пропорции, чтобы обеспечить
                        доходность, максимально близкую к этому индексу. Это
                        «готовая корзина» ценных бумаг, позволяющая инвесторам
                        диверсифицироваться, не выбирая компании самостоятельно,
                        и обычно с низкими комиссиями.
                    </div>
                </div>

                <div
                    className={`education-grid__item ${
                        inView ? "visible" : ""
                    }`}
                >
                    <div className="education-grid__item-icon">
                        <Shield />
                    </div>
                    <div className="education-grid__item-title">
                        Что такое диверсификация?
                    </div>
                    <div className="education-grid__item-desc">
                        Диверсификация — это стратегия распределения ресурсов
                        (денег, усилий) по разным направлениям (активы, бизнес,
                        рынки) для снижения общих рисков и повышения
                        устойчивости, чтобы убыток в одной сфере не привел к
                        краху всего бизнеса, как правило, говорят: «Не класть
                        все яйца в одну корзину».
                    </div>
                </div>
                <div
                    className={`education-grid__item ${
                        inView ? "visible" : ""
                    }`}
                >
                    <div className="education-grid__item-icon">
                        <Activity />
                    </div>
                    <div className="education-grid__item-title">
                        Что такое волатильность?
                    </div>
                    <div className="education-grid__item-desc">
                        Волатильность — это мера изменчивости цены финансового
                        актива (акций, валют, сырья), показывающая, насколько
                        сильно и быстро она колеблется в течение определенного
                        времени . Высокая волатильность означает резкие,
                        непредсказуемые скачки цены (риск и возможность
                        заработка), а низкая — стабильность и плавное движение.
                        Простыми словами, это "резвость" актива: чем резче
                        скачет цена, тем выше волатильность, и наоборот.
                    </div>
                </div>
            </div>
        </div>
    );
}
