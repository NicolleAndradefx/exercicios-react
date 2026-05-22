import Header from "../Header/Header";
import { FaArrowUp } from "react-icons/fa";

const Home = () => {
    return (
    <div className="hero-container">
        <Header />

        <div className="hero-content">
            <h1>
                A frontend developer <br /> that creates free <br /> quality
            </h1>

            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias
                deleniti voluptatibus exercitationem asperiores eligendi impedit.
                Aperiam, cum!
            </p>

            <button>Explore Page <FaArrowUp style={{
                    transform: "rotate(40deg)",
                }}/> 
                </button>
        </div>
    </div>
    );
};

export default Home;