import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary py-12">
      <div className="max-w-[100rem] mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-heading text-xl text-primary-foreground mb-4">JCI Ikeja</h3>
            <p className="font-paragraph text-primary-foreground/80 leading-relaxed">
              Empowering young leaders to create positive change in Ikeja and beyond through
              community service and professional development.
            </p>
          </div>
          <div>
            <h4 className="font-heading text-lg text-primary-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/about" className="block font-paragraph text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                About Us
              </Link>
              <Link to="/board" className="block font-paragraph text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Board of Directors
              </Link>
              <Link to="/events" className="block font-paragraph text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Events & Projects
              </Link>
              <Link to="/join" className="block font-paragraph text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Join Us
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-heading text-lg text-primary-foreground mb-4">Connect</h4>
            <p className="font-paragraph text-primary-foreground/80 mb-4">
              Ready to make a difference? Join our community of young leaders today.
            </p>
            <Link to="/join" className="inline-block mb-6">
              <Button className="bg-buttonbackground text-buttonforeground hover:bg-buttonbackground/90">
                Get Involved
              </Button>
            </Link>
            {/* Social Media Icons */}
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/jci.ikeja/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="https://www.linkedin.com/company/jci-ikeja/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="https://x.com/jciikeja"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                aria-label="X"
              >
                <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.207-6.807-5.967 6.807H2.882l7.432-8.49H1.227l5.051-5.773h6.002l4.882 6.817 5.541-6.807zM11.6 19.773h2.221L5.5 5.471H3.16l8.44 14.302z"/>
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@jciikeja"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                aria-label="TikTok"
              >
                <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19.498 3.094c1.355 0 2.482-1.084 2.482-2.498S20.853 0 19.498 0s-2.482 1.084-2.482 2.498 1.127 2.498 2.482 2.498zm-10.281 13.276c-3.641 0-6.961 3.02-6.961 6.734 0 3.714 3.32 6.734 6.961 6.734 3.64 0 6.961-3.02 6.961-6.734 0-3.714-3.32-6.734-6.961-6.734zm11.52-5.981c.503 1.547 1.243 3.094 2.482 4.141v7.141c0 1.355-1.127 2.498-2.482 2.498h-17.036c-1.355 0-2.482-1.143-2.482-2.498v-17.036c0-1.355 1.127-2.498 2.482-2.498h17.036c1.355 0 2.482 1.143 2.482 2.498v7.754z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="font-paragraph text-primary-foreground/60">
            © 2026 Junior Chamber International Ikeja. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
