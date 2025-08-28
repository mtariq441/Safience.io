import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="mb-4">
              <img 
                src="/attached_assets/generated_images/Safience_logo_transparent_background_daf09f6a.png" 
                alt="Company Logo" 
                className="h-16 w-auto brightness-0 invert"
                data-testid="footer-logo"
              />
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Identity management, threat detection, and victim protection. 
              Securing communities through advanced technology and intelligence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-linkedin">
                <i className="fab fa-linkedin text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-twitter">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-facebook">
                <i className="fab fa-facebook text-xl"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2">
              <li><Link href="/products/umbra" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-umbra">UMbRA</Link></li>
              <li><Link href="/products/emotive" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-emotive">eMotive</Link></li>
              <li><Link href="/products/rtis" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-rtis">RTIS/RVIS</Link></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-api">Enterprise API</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-about">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-careers">Careers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-partners">Partners</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-news">News</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-docs">Documentation</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-training">Training</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-status">Status</a></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-contact">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Company. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-link-privacy">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-link-terms">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-link-security">Security</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-link-compliance">Compliance</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
