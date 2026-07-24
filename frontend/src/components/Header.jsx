import "./../styles/Header.css";

function Header() {
    return (
        <header className="header">

            {/* Left Side - Logo */}
            <div className="header-logo">

                <img
                    src="/flavorfriendlogo.png"
                    alt="Flavor Friend AI Logo"
                />

            </div>


            {/* Center - Title */}
            <div className="header-title">

                <h1>Flavor Friend AI</h1>

                <p>Turn your pantry into your next meal.</p>

            </div>


            {/* Right Side - Menu Button */}
            <div className="header-menu">

                <button className="menu-button">

                    ☰

                </button>

            </div>

        </header>
    );
}

export default Header;