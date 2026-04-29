import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-zinc-100 text-zinc-800 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
        
        {/* Brand Section */}
        <div>
          <a href="/" className="text-3xl font-bold block mb-4">MyBrand</a>
          <p className="text-sm text-zinc-600">Building better experiences, one pixel at a time.</p>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="text-lg font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="/about" className="hover:text-orange-600 transition">About Us</a></li>
            <li><a href="/services" className="hover:text-orange-600 transition">Services</a></li>
            <li><a href="/contact" className="hover:text-orange-600 transition">Contact</a></li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h4 className="text-lg font-semibold mb-2">Follow Us</h4>
          <ul className="flex gap-4">
            <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-orange-600">Twitter</a></li>
            <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-orange-600">GitHub</a></li>
            <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-orange-600">LinkedIn</a></li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-10 text-center text-sm text-zinc-500">
        &copy; {new Date().getFullYear()} MyBrand. All rights reserved.
      </div>
    </footer>
  );
};


export default Footer;
