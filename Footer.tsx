export function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-auto print:hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <h3 className="font-bold text-lg mb-4">About Portal</h3>
            <p className="text-gray-300 leading-relaxed">
              This portal provides immediate access to examination results for students across the nation. 
              Designed for speed, security, and accessibility.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white">Disclaimer</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Accessibility Statement</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Support</h3>
            <p className="text-gray-300">
              Email: support@examportal.gov.in<br />
              Helpline: 1800-11-1234 (Toll Free)<br />
              Mon-Fri: 9:00 AM - 5:30 PM
            </p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-xs text-gray-400">
          <p>© {new Date().getFullYear()} National Examination Result Portal. All rights reserved.</p>
          <p className="mt-2">Designed and Developed by National Informatics Centre.</p>
        </div>
      </div>
    </footer>
  );
}
