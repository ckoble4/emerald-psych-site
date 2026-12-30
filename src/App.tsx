import React, { useEffect, useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom';
import Home from './Components/Home/Home';
import SiteHeader from './Components/SiteHeader/SiteHeader';
import Services from './Components/Services/Services';
import Contact from './Components/Contact/Contact';
import Staff from './Components/Staff/Staff';
import SiteFooter from './Components/SiteFooter/SiteFooter';

function App() {
    const [width, setWindowWidth] = useState(0);
    const [footerHeight, setFooterHeight] = useState(0);
    const [pad, setPad] = useState('0px 0px 80px 0px');

    useEffect(() => {
        updateDimensions();

        window.addEventListener("resize", updateDimensions);
        return () =>
            window.removeEventListener("resize", updateDimensions);
    }, [])


    useEffect(() => {
        const hStr: string = `0px 0px ${footerHeight}px 0px`;
        setPad(hStr);
    }, [footerHeight])

    const updateDimensions = () => {
        const width = window.innerWidth;
        setWindowWidth(width);

        const height = (document.getElementById('footer')?.clientHeight ?? 80) + 25;
        setFooterHeight(height);
    }

    const setHeight = (num: number): void => {
        setFooterHeight(num);
    }

    return (
        <div className={"app " + (width >= 800 ? "font-full" : "font-mobile")} style={{ 'padding': pad }}>
            <SiteHeader pageWidth={width} />
            <Routes>
                <Route path='/' element={<Home pageWidth={width} />} />
                <Route path='/services' element={<Services />} />
                <Route path='/staff' element={<Staff />} />
                <Route path='/contact' element={<Contact />} />
            </Routes>
            <SiteFooter pageWidth={width} setHeight={setHeight} />
        </div>
    );
}

export default App;
