export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="text-2xl font-bold mb-4" data-testid="text-footer-name">강호준</div>
          <p className="text-slate-400 mb-6" data-testid="text-footer-tagline">혁신적인 웹 개발자 • 창의적인 문제 해결사</p>
          <div className="flex justify-center space-x-6 mb-8">
            <a 
              href="#" 
              className="text-slate-400 hover:text-white transition-colors"
              data-testid="link-footer-github"
            >
              <i className="fab fa-github text-xl"></i>
            </a>
            <a 
              href="#" 
              className="text-slate-400 hover:text-white transition-colors"
              data-testid="link-footer-linkedin"
            >
              <i className="fab fa-linkedin text-xl"></i>
            </a>
            <a 
              href="#" 
              className="text-slate-400 hover:text-white transition-colors"
              data-testid="link-footer-twitter"
            >
              <i className="fab fa-twitter text-xl"></i>
            </a>
            <a 
              href="#" 
              className="text-slate-400 hover:text-white transition-colors"
              data-testid="link-footer-instagram"
            >
              <i className="fab fa-instagram text-xl"></i>
            </a>
          </div>
          <div className="border-t border-slate-700 pt-8">
            <p className="text-slate-400" data-testid="text-copyright">&copy; 2024 강호준. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
