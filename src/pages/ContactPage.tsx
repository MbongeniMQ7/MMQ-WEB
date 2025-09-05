import Navigation from '@/components/Navigation';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const ContactPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20"> {/* Add padding to account for fixed navigation */}
        <Contact />
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;
