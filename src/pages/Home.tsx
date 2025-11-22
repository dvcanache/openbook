import React from 'react';
import Hero from '../components/Hero';
import BookGrid from '../components/BookGrid';
import Benefits from '../components/Benefits';
import Testimonials from '../components/Testimonials';

const Home: React.FC = () => {
    return (
        <main>
            <Hero />
            <BookGrid />
            <Benefits />
            <Testimonials />
        </main>
    );
};

export default Home;
