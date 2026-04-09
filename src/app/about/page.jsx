import Image from "next/image";
import cena from '../../assests/images/cena.jpg'
const AboutPage = () => {
    return (
        <div>
            <h2>This is About Page</h2>
            <Image width="500" height="200" src="https://images.unsplash.com/photo-1614729939124-032f0b56c9ce" alt="moon pic"></Image>
            <Image width="500" height="200" src="/random.jpg" alt="random pic"></Image>
            <Image width="300" height="500" src={cena} alt="cena"></Image>
        </div>
    );
};

export default AboutPage;