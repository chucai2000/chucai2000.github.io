import { Moon, Sun, Mail, Linkedin, Github } from 'lucide-react';
import { useState, useEffect } from 'react';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
      setTheme(savedTheme);
    } else if (prefersDark) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <button
        onClick={toggleTheme}
        className="fixed top-6 right-6 p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        aria-label="Toggle theme"
      >
        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
      </button>

      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        <header className="mb-16">
          <h1 className="text-4xl md:text-5xl font-normal mb-6">Your Name</h1>

          <div className="prose dark:prose-invert max-w-none mb-6">
            <p className="text-lg leading-relaxed">
              Welcome to my personal webpage. I'm a [your role/title] passionate about [your interests].
              This is a brief introduction about yourself, your work, and what you do. Keep it concise and engaging.
            </p>
          </div>

          <div className="flex gap-4 text-sm">
            <a
              href="mailto:your.email@example.com"
              className="text-blue-600 dark:text-blue-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors flex items-center gap-1"
            >
              <Mail size={16} />
              Email
            </a>
            <a
              href="https://linkedin.com/in/yourprofile"
              className="text-blue-600 dark:text-blue-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors flex items-center gap-1"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
            <a
              href="https://github.com/yourprofile"
              className="text-blue-600 dark:text-blue-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors flex items-center gap-1"
            >
              <Github size={16} />
              GitHub
            </a>
          </div>
        </header>

        <section className="mb-16">
          <h2 className="text-3xl font-normal mb-8 pb-2 border-b border-gray-200 dark:border-gray-700">Projects</h2>

          <div className="space-y-12">
            <article className="flex flex-col md:flex-row gap-6">
              <div className="md:w-48 flex-shrink-0">
                <img
                  src="https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Project 1"
                  className="w-full rounded-lg hover:opacity-80 transition-opacity"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-medium mb-2">
                  <a
                    href="#"
                    className="text-blue-600 dark:text-blue-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                  >
                    Project Title One
                  </a>
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                  Conference/Journal Name, 2024
                </p>
                <p className="leading-relaxed mb-3">
                  A brief description of your project. Explain what it does, why it matters, and what makes it interesting.
                  Keep it informative but concise.
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">Collaborators:</span> Name One, Name Two, Name Three
                </p>
              </div>
            </article>

            <article className="flex flex-col md:flex-row gap-6">
              <div className="md:w-48 flex-shrink-0">
                <img
                  src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Project 2"
                  className="w-full rounded-lg hover:opacity-80 transition-opacity"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-medium mb-2">
                  <a
                    href="#"
                    className="text-blue-600 dark:text-blue-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                  >
                    Project Title Two
                  </a>
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                  Conference/Journal Name, 2023
                </p>
                <p className="leading-relaxed mb-3">
                  Another project description. This demonstrates how you can showcase multiple projects with consistent formatting.
                  Add as many projects as you need by duplicating this structure.
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">Collaborators:</span> Name Four, Name Five
                </p>
              </div>
            </article>

            <article className="flex flex-col md:flex-row gap-6">
              <div className="md:w-48 flex-shrink-0">
                <img
                  src="https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Project 3"
                  className="w-full rounded-lg hover:opacity-80 transition-opacity"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-medium mb-2">
                  <a
                    href="#"
                    className="text-blue-600 dark:text-blue-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                  >
                    Project Title Three
                  </a>
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                  Conference/Journal Name, 2023
                </p>
                <p className="leading-relaxed mb-3">
                  A third project example showing the flexible layout. You can adjust image sizes by modifying the
                  <code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-sm"> md:w-48</code> class.
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">Collaborators:</span> Name Six, Name Seven, Name Eight
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-normal mb-8 pb-2 border-b border-gray-200 dark:border-gray-700">About</h2>

          <div className="prose dark:prose-invert max-w-none">
            <p className="leading-relaxed mb-4">
              This section can contain more detailed information about your background, education, interests, or any other
              content you'd like to share. The layout is flexible and adapts to different screen sizes.
            </p>
            <p className="leading-relaxed">
              You can easily customize colors, fonts, spacing, and layout by editing the Tailwind CSS classes.
              The theme automatically adapts to your browser's color scheme preference, and you can toggle between
              light and dark modes using the button in the top-right corner.
            </p>
          </div>
        </section>

        <footer className="text-center text-sm text-gray-500 dark:text-gray-400 py-8 border-t border-gray-200 dark:border-gray-700">
          <p>© 2024 Your Name. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
