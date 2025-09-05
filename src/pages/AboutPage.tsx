import Navigation from '@/components/Navigation';
import About from '@/components/About';
import Footer from '@/components/Footer';

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20"> {/* Add padding to account for fixed navigation */}
        <About />
      </div>
      <Footer />
    </div>
  );
};

export default AboutPage;
