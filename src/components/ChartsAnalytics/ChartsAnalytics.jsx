import "./ChartsAnalytics.scss";
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Area,
    AreaChart,
} from "recharts";
import useInView from "../../hooks/useInView";

export default function ChartsAnalytics() {
    const lineData = [
        { month: "Янв", portfolio: 10000, benchmark: 10000 },
        { month: "Фев", portfolio: 10500, benchmark: 10200 },
        { month: "Мар", portfolio: 11200, benchmark: 10800 },
        { month: "Апр", portfolio: 11800, benchmark: 11200 },
        { month: "Май", portfolio: 12800, benchmark: 11900 },
        { month: "Июн", portfolio: 13500, benchmark: 12400 },
        { month: "Июл", portfolio: 14800, benchmark: 13200 },
        { month: "Авг", portfolio: 15900, benchmark: 14100 },
    ];

    const barData = [
        { asset: "Акции", roi: 12.5 },
        { asset: "Облигации", roi: 5.2 },
        { asset: "Золото", roi: 7.8 },
        { asset: "Крипто", roi: 25.3 },
    ];

    const { ref, inView } = useInView({ threshold: 0.3 });

    return (
        <div className="charts-demo">
            <h3 className="charts-demo-title title">Графики и аналитика</h3>
            <div className="charts-demo-desc desc">
                Профессиональные визуализации для глубокого анализа рынка
            </div>
            <div className="charts-demo-grid" ref={ref}>
                <div className={`chart from-left ${inView ? "visible" : ""}`}>
                    <h4 className="chart-label">
                        Пример графика • Рассчет прибыли
                    </h4>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart
                                data={lineData}
                                margin={{ right: 50, bottom: 10 }}
                            >
                                <defs>
                                    <linearGradient
                                        id="portfolioGradient"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="5%"
                                            stopColor="#D4AF37"
                                            stopOpacity={0.3}
                                        />
                                        <stop
                                            offset="95%"
                                            stopColor="#D4AF37"
                                            stopOpacity={0}
                                        />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="rgba(212,175,55,0.1)"
                                />
                                <XAxis
                                    dataKey="month"
                                    stroke="#D4AF37"
                                    tick={{ fill: "#888" }}
                                />
                                <YAxis
                                    stroke="#D4AF37"
                                    tick={{ fill: "#888" }}
                                    tickFormatter={(value) =>
                                        `${(value / 1000).toFixed(0)}т`
                                    }
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "rgba(0, 0, 0, 0.95)",
                                        border: "1px solid rgba(212,175,55,0.3)",
                                        borderRadius: "12px",
                                    }}
                                    labelStyle={{ color: "#D4AF37" }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="portfolio"
                                    stroke="#D4AF37"
                                    strokeWidth={3}
                                    fill="url(#portfolioGradient)"
                                    name="Реальная прибыль"
                                />
                                <Line
                                    type="monotone"
                                    dataKey="benchmark"
                                    stroke="#888"
                                    strokeWidth={2}
                                    strokeDasharray="5 5"
                                    name="Прогноз"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div
                    className={`diagram from-right ${inView ? "visible" : ""}`}
                >
                    <h4 className="diagram-label">
                        Сравнение доходности активов
                    </h4>
                    <div className="diagram-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={barData}>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="rgba(212,175,55,0.1)"
                                />
                                <XAxis
                                    dataKey="asset"
                                    stroke="#D4AF37"
                                    tick={{ fill: "#888" }}
                                />
                                <YAxis
                                    stroke="#D4AF37"
                                    tick={{ fill: "#888" }}
                                    tickFormatter={(value) => `${value}%`}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "rgba(0, 0, 0, 0.95)",
                                        border: "1px solid rgba(212,175,55,0.3)",
                                        borderRadius: "12px",
                                    }}
                                    labelStyle={{ color: "#D4AF37" }}
                                    formatter={(value) => [
                                        `${value}%`,
                                        "Доходность",
                                    ]}
                                />
                                <Bar
                                    dataKey="roi"
                                    fill="url(#barGradient)"
                                    radius={[8, 8, 0, 0]}
                                />
                                <defs>
                                    <linearGradient
                                        id="barGradient"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="#D4AF37"
                                            stopOpacity={1}
                                        />
                                        <stop
                                            offset="100%"
                                            stopColor="#C4941F"
                                            stopOpacity={0.8}
                                        />
                                    </linearGradient>
                                </defs>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
