import "./index.scss";
import logo from "../../assets/logo.png";

function Nav() {
    return (
        <nav className="nav">
            <div className="navdar">
                <img src={logo} alt="Startico logo" />
                <div className="right">
                    <ul>
                        <li><a href="#">Our Story</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Contact</a></li>
                        <li><a href="#">Pricing</a></li>
                    </ul>
                    <div className="btn">
                        <button className="btn-outline">Log in</button>
                        <button className="btn-filled">Try for free</button>
                    </div>
                </div>
            </div>
        </nav>

    );
};

export default Nav;

