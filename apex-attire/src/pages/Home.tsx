import { HeroCanvas } from '../components/HeroCanvas';
import { Products } from '../components/Products';
import { AboutUs } from '../components/AboutUs';
import { Reviews } from '../components/Reviews';

export function Home() {
    return (
        <>
            <HeroCanvas />
            <Products />
            <AboutUs />
            <Reviews />
        </>
    );
}
