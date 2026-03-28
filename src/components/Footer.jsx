const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-white/10">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-gray-400">
          <span className="text-white font-semibold">Rahul</span> • Made with ❤️ in Lucknow
        </p>
        <p className="text-gray-500 text-sm mt-2">
          © {new Date().getFullYear()} All rights reserved
        </p>
      </div>
    </footer>
  )
}

export default Footer
