import { useState } from "react";
import useInView from "../../hooks/useInView";
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";

import "./TrySimulation.scss";

const HISTORY = {
    sp500: [11.2, -1.8, 9.5, 12.4, 7.6, 14.3, 4.1, 18.7, 26.4, 15.1],
    gold: [4.3, 7.1, -2.5, 6.4, 3.2, 12.8, -1.1, 9.3, 5.4, 7.9],
    bonds: [2.8, 3.1, 1.9, 4.0, 2.2, 3.5, 1.4, 2.8, 3.0, 2.6],
    crypto: [35, -18, 120, -40, 60, 110, -55, 30, 95, 40],
    it: [18, 22, -5, 30, 12, 27, 8, 35, 40, 20],
    oil: [6, -12, 14, -4, 9, 22, -18, 12, 8, 15],
};

function generateData(initial, monthly, strategy) {
    const history = HISTORY[strategy];
    let value = initial;
    const data = [];

    for (let year = 0; year < history.length; year++) {
        for (let m = 0; m < 12; m++) {
            value += monthly;
            value *= 1 + history[year] / 100 / 12;
        }

        data.push({
            year: `Год ${year + 1}`,
            value: Math.round(value),
        });
    }

    return data;
}

const formatAxis = (n) => {
    if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
    if (n >= 1000) return (n / 1000).toFixed(0) + "k";
    return n;
};

const formatRub = (n) => n.toLocaleString("ru-RU").replace(",", " ") + " ₽";

export default function TrySimulation() {
    const { ref, inView } = useInView({ threshold: 0.3 }); // это для анимации, возвращает inView = true когда прокручивается до 30% видимости объекта

    const [amount, setAmount] = useState(50000);
    const [monthly, setMonthly] = useState(3000);
    const [strategy, setStrategy] = useState("sp500");
    const [data, setData] = useState(null);

    const handleSimulate = () => {
        setData(generateData(+amount, +monthly, strategy));
    };

    return (
        <section
            className={`try-simulation ${inView ? "visible" : ""}`}
            ref={ref}
            id="try-simulation"
        >
            <h3 className="trysimulation-title title">Попробуйте симуляцию</h3>

            <div className="trysimulation-desc desc">
                Введите параметры инвестирования и посмотрите,
                <br />
                как могла бы расти стоимость вашего портфеля.
            </div>

            <div className="sim-container">
                <div className="sim-left card">
                    <div className="sim-field">
                        <label>Начальная сумма (₽)</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                    </div>

                    <div className="sim-field">
                        <label>Ежемесячное инвестирование (₽)</label>
                        <input
                            type="number"
                            value={monthly}
                            onChange={(e) => setMonthly(e.target.value)}
                        />
                    </div>

                    <div className="sim-field">
                        <label>Стратегия</label>
                        <select
                            value={strategy}
                            onChange={(e) => setStrategy(e.target.value)}
                        >
                            <option value="sp500">S&P 500</option>
                            <option value="gold">Золото</option>
                            <option value="bonds">Облигации</option>
                            <option value="crypto">Криптовалюта</option>
                            <option value="it">IT-сектор (FAANG)</option>
                            <option value="oil">Нефть BRENT</option>
                        </select>
                    </div>

                    <button className="sim-btn" onClick={handleSimulate}>
                        Рассчитать доходность
                    </button>
                </div>

                <div className="sim-right card">
                    {data ? (
                        <>
                            <div className="sim-graph-title">
                                Прогноз роста портфеля
                            </div>

                            <div className="sim-chart">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={data}>
                                        <defs>
                                            <linearGradient
                                                id="goldGradient"
                                                x1="0"
                                                y1="0"
                                                x2="0"
                                                y2="1"
                                            >
                                                <stop
                                                    offset="5%"
                                                    stopColor="#D4AF37"
                                                    stopOpacity={0.45}
                                                />
                                                <stop
                                                    offset="95%"
                                                    stopColor="#D4AF37"
                                                    stopOpacity={0}
                                                />
                                            </linearGradient>
                                        </defs>

                                        <CartesianGrid
                                            strokeDasharray="4 4"
                                            stroke="rgba(212,175,55,0.15)"
                                        />

                                        <XAxis
                                            dataKey="year"
                                            tick={{
                                                fill: "#c7c7c7",
                                                fontSize: "0.75rem",
                                            }}
                                        />
                                        <YAxis
                                            tick={{
                                                fill: "#c7c7c7",
                                                fontSize: "0.75rem",
                                            }}
                                            tickFormatter={formatAxis}
                                        />

                                        <Tooltip
                                            contentStyle={{
                                                background: "rgba(0,0,0,0.85)",
                                                border: "1px solid rgba(212,175,55,0.3)",
                                                borderRadius: "0.6rem",
                                            }}
                                            formatter={(value) =>
                                                formatRub(value)
                                            }
                                        />

                                        <Area
                                            type="monotone"
                                            dataKey="value"
                                            stroke="#D4AF37"
                                            strokeWidth={3}
                                            fill="url(#goldGradient)"
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="sim-summary">
                                Итоговая стоимость:
                                <span>
                                    {formatRub(data[data.length - 1].value)}
                                </span>
                            </div>

                            <div className="sim-horizon">
                                Горизонт инвестирования — 10 лет
                            </div>
                        </>
                    ) : (
                        <p className="sim-placeholder">
                            Укажите параметры и нажмите «Рассчитать»
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
}
