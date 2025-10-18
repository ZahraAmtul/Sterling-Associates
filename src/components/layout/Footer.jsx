import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { footerData } from '../../data/footerData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          {/* Company Info */}
          <div className="footer__column">
            <h4 className="footer__logo">Sterling & Associates</h4>
            <p className="footer__tagline">
              Excellence in legal counsel since 1980
            </p>
            <div className="footer__contact">
              <div className="footer__contact-item">
                <MapPin className="w-4 h-4" />
                <span>One Financial Plaza, Suite 3500<br />Boston, MA 02111</span>
              </div>
              <div className="footer__contact-item">
                <Phone className="w-4 h-4" />
                <span>+1 (617) 555-0100</span>
              </div>
              <div className="footer__contact-item">
                <Mail className="w-4 h-4" />
                <span>contact@sterlinglaw.com</span>
              </div>
            </div>
          </div>
          
          {/* Practice Areas */}
          <div className="footer__column">
            <h5 className="footer__heading">Practice Areas</h5>
            <ul className="footer__list">
              {footerData.practiceAreas.map((item, index) => (
                <li key={index}>
                  <a href={item.href} className="footer__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Firm Links */}
          <div className="footer__column">
            <h5 className="footer__heading">Firm</h5>
            <ul className="footer__list">
              {footerData.firmLinks.map((item, index) => (
                <li key={index}>
                  <a href={item.href} className="footer__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Connect */}
          <div className="footer__column">
            <h5 className="footer__heading">Connect With Us</h5>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="footer__social-link" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="footer__social-link" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <div className="footer__newsletter">
              <h6 className="footer__newsletter-title">Subscribe to our newsletter</h6>
              <form className="footer__newsletter-form">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="footer__newsletter-input"
                  required
                />
                <button type="submit" className="footer__newsletter-btn">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} Sterling & Associates. All rights reserved.
          </p>
          <div className="footer__bottom-links">
            <a href="#" className="footer__bottom-link">Privacy Policy</a>
            <a href="#" className="footer__bottom-link">Terms of Service</a>
            <a href="#" className="footer__bottom-link">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;