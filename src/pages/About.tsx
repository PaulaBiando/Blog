import { motion } from 'motion/react';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-serif font-light text-[#1a1a1a] tracking-tight mb-6">
          About <span className="italic text-[#5A5A40]">The Journal</span>
        </h1>
        <p className="text-xl text-[#1a1a1a]/70 font-light max-w-2xl mx-auto">
          A platform for sharing ideas, stories, and knowledge with the world.
        </p>
      </div>

      <div className="bg-white rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#1a1a1a]/5 overflow-hidden mb-16">
        <div className="px-6 py-12 sm:px-16 sm:py-20">
          <div className="max-w-none text-[#1a1a1a]/80 leading-relaxed text-lg font-light">
            <h2 className="text-3xl font-serif font-medium text-[#1a1a1a] mb-6">Our Mission</h2>
            <p className="mb-8">
              At The Journal, we believe that everyone has a story to tell and knowledge to share. 
              Our mission is to provide a clean, intuitive, and powerful platform that empowers 
              writers, thinkers, and creators to publish their content without technical hurdles.
            </p>
            
            <h2 className="text-3xl font-serif font-medium text-[#1a1a1a] mb-6 mt-16">What We Offer</h2>
            <ul className="space-y-6 mb-8">
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 text-[#5A5A40] mr-4">✓</span>
                <span><strong className="font-medium text-[#1a1a1a]">Seamless Writing Experience:</strong> Focus on your content with our distraction-free editor.</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 text-[#5A5A40] mr-4">✓</span>
                <span><strong className="font-medium text-[#1a1a1a]">Community Engagement:</strong> Connect with readers through our integrated commenting system.</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 text-[#5A5A40] mr-4">✓</span>
                <span><strong className="font-medium text-[#1a1a1a]">Categorization:</strong> Organize your thoughts with flexible categories and tags.</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 text-[#5A5A40] mr-4">✓</span>
                <span><strong className="font-medium text-[#1a1a1a]">Responsive Design:</strong> Read and write comfortably on any device, from desktop to mobile.</span>
              </li>
            </ul>

            <h2 className="text-3xl font-serif font-medium text-[#1a1a1a] mb-6 mt-16">The Technology</h2>
            <p className="mb-8">
              The Journal is built using modern web technologies to ensure a fast, secure, and 
              reliable experience. The frontend is powered by React and Tailwind CSS, providing 
              a snappy and beautiful user interface. The backend utilizes Node.js and Express, 
              backed by a robust SQLite database for efficient data management.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <h3 className="text-2xl font-serif font-medium text-[#1a1a1a] mb-8">Connect With Us</h3>
        <div className="flex justify-center space-x-8">
          <a href="#" className="text-[#1a1a1a]/40 hover:text-[#1a1a1a] transition-colors">
            <span className="sr-only">GitHub</span>
            <Github className="h-6 w-6" />
          </a>
          <a href="#" className="text-[#1a1a1a]/40 hover:text-[#1a1a1a] transition-colors">
            <span className="sr-only">Twitter</span>
            <Twitter className="h-6 w-6" />
          </a>
          <a href="#" className="text-[#1a1a1a]/40 hover:text-[#1a1a1a] transition-colors">
            <span className="sr-only">LinkedIn</span>
            <Linkedin className="h-6 w-6" />
          </a>
          <a href="#" className="text-[#1a1a1a]/40 hover:text-[#1a1a1a] transition-colors">
            <span className="sr-only">Email</span>
            <Mail className="h-6 w-6" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
