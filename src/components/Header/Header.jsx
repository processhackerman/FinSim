import Logo from "../Logo";
import "./Header.scss";
import scrollToId from "../../utils";

export default function Header() {
    return (
        <header className="header">
            <Logo />
            <nav className="header-nav">
                <button
                    type="button"
                    className="header-nav-link"
                    onClick={() => {
                        scrollToId("how-it-works");
                    }}
                >
                    Как работает
                </button>
                <button
                    type="button"
                    className="header-nav-link"
                    onClick={() => {
                        scrollToId("features");
                    }}
                >
                    Возможности
                </button>
                <button
                    type="button"
                    className="header-nav-link"
                    onClick={() => {
                        scrollToId("education");
                    }}
                >
                    Обучение
                </button>
                <button
                    type="button"
                    className="header-nav-link golden"
                    onClick={() => {
                        scrollToId("try-simulation");
                    }}
                >
                    Попробовать
                </button>
            </nav>
        </header>
    );
}
