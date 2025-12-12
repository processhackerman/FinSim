import "./Footer.scss";
import Logo from "../Logo";
import { Github, Mail, Globe } from "lucide-react";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="top">
                <div className="footer-info">
                    <Logo />
                    <p>Образовательный финансовый симулятор для студентов</p>
                </div>

                <div className="footer-contacts">
                    <Github />
                    <Mail />
                    <Globe />
                </div>
            </div>
            <div className="divider"></div>
            <div className="bottom">
                <p>
                    &copy; 2025 FinSim — Образовательный финансовый симулятор.
                    Все права защищены.
                </p>
                <p>
                    Это школьный проект в образовательных целях. Не является
                    финансовой консультацией.
                </p>
            </div>
        </footer>
    );
}
