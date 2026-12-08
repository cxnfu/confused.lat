// Config mínima de Tailwind v3 para @nextui-org/react v1.
// NextUI expone sus colores como variables CSS (--nextui-*); aquí se
// mapean al tema de Tailwind para que utilidades como `text-default-600`
// o `border-default-200` resuelvan dentro del provider.
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        default: {
          50: "var(--nextui-default-50)",
          100: "var(--nextui-default-100)",
          200: "var(--nextui-default-200)",
          300: "var(--nextui-default-300)",
          400: "var(--nextui-default-400)",
          500: "var(--nextui-default-500)",
          600: "var(--nextui-default-600)",
          700: "var(--nextui-default-700)",
          800: "var(--nextui-default-800)",
          900: "var(--nextui-default-900)",
        },
        foreground: "var(--nextui-foreground)",
        background: "var(--nextui-background)",
        primary: "var(--nextui-primary)",
      },
    },
  },
  plugins: [],
};
