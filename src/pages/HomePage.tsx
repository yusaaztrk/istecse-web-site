import React from 'react';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { MobileServices } from '../components/MobileServices';
import { EnterpriseSolutions } from '../components/EnterpriseSolutions';
import { GraphicServices } from '../components/GraphicServices';
import { SocialMediaServices } from '../components/SocialMediaServices';
import { AboutUs } from '../components/AboutUs';
import { TechStack } from '../components/TechStack';
import { FAQ } from '../components/FAQ';
import { Testimonials } from '../components/Testimonials';
import { Referanslar } from '../components/Referanslar';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

export const HomePage = () => {
  return (
    <main>
      <Hero />
      <Services />
      <MobileServices />
      <GraphicServices />
      <SocialMediaServices />
      <EnterpriseSolutions />
      <AboutUs />
      <TechStack />
      <FAQ />
      <Testimonials />
      <Referanslar />
      <Contact />
    </main>
  );
};
