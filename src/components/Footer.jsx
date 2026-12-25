import { siteConfig } from '../config/siteConfig'

const Footer = () => {
  return (
    <footer className="py-10 px-4 border-t border-white/10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <p className="text-gray-300 text-sm">
            <span className="text-white font-semibold">{siteConfig.developerName}</span> •{' '}
            <span className="text-indigo-400 font-semibold">{siteConfig.brandName}</span> (
            {siteConfig.challengeName})
          </p>
          <p className="text-gray-500 text-xs mt-1">
            © {new Date().getFullYear()} {siteConfig.developerName}. {siteConfig.tagline}
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs text-gray-400">
          <a href="#tools" className="hover:text-white transition-colors">
            100 Tools
          </a>
          <a href="#portfolio" className="hover:text-white transition-colors">
            Projects
          </a>
          <a
            href={siteConfig.githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
