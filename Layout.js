
export default function Layout({ children }) {
    return (
        <div 
            className="min-h-screen animated-bg" 
            style={{
                background: 'var(--use-background-gradient, 1) === "1" ? var(--background-gradient) : var(--color-background, #0f1724)',
                backgroundImage: 'var(--background-gradient, linear-gradient(to bottom right, #0f1724, #1a2332, #0f1724))'
            }}
        >
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Roboto:wght@300;400;500;700&family=Poppins:wght@300;400;500;600;700&family=Montserrat:wght@300;400;500;600;700&family=Lato:wght@300;400;700&family=Open+Sans:wght@300;400;600;700&family=Noto+Sans:wght@300;400;500;600;700&family=Noto+Sans+JP:wght@300;400;500;700&family=Noto+Sans+SC:wght@300;400;500;700&family=Noto+Sans+Arabic:wght@300;400;500;700&display=swap" rel="stylesheet" />
      <style>{`
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: rgba(15, 23, 36, 0.5);
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(99, 102, 241, 0.5);
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(99, 102, 241, 0.8);
        }

        /* Custom styles for Slider component */
        .slider-track {
            background-color: #003333;
        }
        .slider-range {
            background-color: #00ffff;
        }
        .slider-thumb {
            border: 2px solid #00ffff;
            background-color: #000;
            box-shadow: 0 0 5px #00ffff;
        }
        .slider-thumb:focus-visible {
            outline: none;
            box-shadow: 0 0 0 3px #000, 0 0 0 5px #00ffff;
        }

        /* Gradient text utility */
        .gradient-text {
          background: var(--text-gradient);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Animated background */
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animated-bg.animate {
          background-size: 200% 200%;
          animation: gradientShift 15s ease infinite;
        }
        `}</style>
      <main>{children}</main>
    </div>
  );
}