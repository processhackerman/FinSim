import { TrendingUp } from "lucide-react"

export default function Logo() {
    return(
        <div className="logo">
            <div className="logo-icon">
                <TrendingUp />
            </div>
            <div className="logo-body">
                <h4>FinSim</h4>
                <p>финансовый симулятор</p>
            </div>
        </div>
    )
}