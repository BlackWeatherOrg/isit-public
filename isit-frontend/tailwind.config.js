module.exports = {
    darkMode: "class",
    content: [
      "./src/**/*.{js,ts,jsx,tsx}",
      "./pages/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          background: "var(--background)",
          foreground: "var(--foreground)",
          'aside-bg': "var(--aside-bg)",
          'aside-border': "var(--aside-border)",
          'aside-text': "var(--aside-text)",
          'aside-hover': "var(--aside-hover)",
          'divider': "var(--divider)",
        },
      },
    },
    plugins: [],
  }