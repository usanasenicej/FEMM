module.exports = {
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "background-color0": "var(--background-color0)",
        "background-color2": "var(--background-color2)",
        "bg-1c1d21": "var(--bg-1c1d21)",
        "bg-8181a5": "var(--bg-8181a5)",
        "bg-ffffff": "var(--bg-ffffff)",
        brandingerror: "var(--brandingerror)",
        "brandingsuccess-dark": "var(--brandingsuccess-dark)",
        brandingwarning: "var(--brandingwarning)",
        "gray-scalegray-100": "var(--gray-scalegray-100)",
        "gray-scalegray-200": "var(--gray-scalegray-200)",
        "gray-scalegray-300": "var(--gray-scalegray-300)",
        "gray-scalegray-400": "var(--gray-scalegray-400)",
        "gray-scalegray-50": "var(--gray-scalegray-50)",
        "gray-scalegray-500": "var(--gray-scalegray-500)",
        "gray-scalegray-600": "var(--gray-scalegray-600)",
        "gray-scalegray-700": "var(--gray-scalegray-700)",
        "gray-scalegray-800": "var(--gray-scalegray-800)",
        "gray-scalegray-900": "var(--gray-scalegray-900)",
        "gray-scalewhite": "var(--gray-scalewhite)",
        "main-color1": "var(--main-color1)",
        "neutral-colors100": "var(--neutral-colors100)",
        "neutral-colors200": "var(--neutral-colors200)",
        "neutral-colors300": "var(--neutral-colors300)",
        "neutral-colors400": "var(--neutral-colors400)",
        "neutral-colors600": "var(--neutral-colors600)",
        "neutral-colors700": "var(--neutral-colors700)",
        "neutral-colors800": "var(--neutral-colors800)",
        "othergreen-50": "var(--othergreen-50)",
        "otherred-50": "var(--otherred-50)",
        "outline-ececf2": "var(--outline-ececf2)",
        "primary-colorscolor-1": "var(--primary-colorscolor-1)",
        "sec-100": "var(--sec-100)",
        "secondary-100": "var(--secondary-100)",
        "secondary-colorscolor-1": "var(--secondary-colorscolor-1)",
        "secondary-colorscolor-4": "var(--secondary-colorscolor-4)",
        stroke: "var(--stroke)",
        surfacebackground: "var(--surfacebackground)",
        surfaceborder: "var(--surfaceborder)",
        surfacewhite: "var(--surfacewhite)",
        "system-colorsgreen-300": "var(--system-colorsgreen-300)",
        "system-colorsred-300": "var(--system-colorsred-300)",
        "tags-badges-5e81f4-10": "var(--tags-badges-5e81f4-10)",
        "text-100": "var(--text-100)",
        "text-50": "var(--text-50)",
        themewhite: "var(--themewhite)",
        typelight: "var(--typelight)",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        "body-large": "var(--body-large-font-family)",
        "body-large-body-large-400":
          "var(--body-large-body-large-400-font-family)",
        "body-large-body-large-600":
          "var(--body-large-body-large-600-font-family)",
        "body-medium-body-medium-400":
          "var(--body-medium-body-medium-400-font-family)",
        "body-medium-body-medium-500":
          "var(--body-medium-body-medium-500-font-family)",
        "body-medium-body-medium-600":
          "var(--body-medium-body-medium-600-font-family)",
        "body-small-body-small-400":
          "var(--body-small-body-small-400-font-family)",
        "body-small-body-small-500":
          "var(--body-small-body-small-500-font-family)",
        "body-XL-body-XL-500": "var(--body-XL-body-XL-500-font-family)",
        "button-2-medium-15p": "var(--button-2-medium-15p-font-family)",
        "CAPS-LOCK-medium-caps-lock":
          "var(--CAPS-LOCK-medium-caps-lock-font-family)",
        "CAPS-LOCK-small-caps-lock":
          "var(--CAPS-LOCK-small-caps-lock-font-family)",
        "header-h1": "var(--header-h1-font-family)",
        "heading-04-heading-04-400":
          "var(--heading-04-heading-04-400-font-family)",
        "icons-solid-18px": "var(--icons-solid-18px-font-family)",
        "light-basic-typography-paragraph-small":
          "var(--light-basic-typography-paragraph-small-font-family)",
        "light-button-2-button-default":
          "var(--light-button-2-button-default-font-family)",
        "paragraph-small": "var(--paragraph-small-font-family)",
        "special-headings-display-4":
          "var(--special-headings-display-4-font-family)",
        "text-14px-bold": "var(--text-14px-bold-font-family)",
        "text-14px-regular": "var(--text-14px-regular-font-family)",
        "text-single-100-medium": "var(--text-single-100-medium-font-family)",
        "text-single-300-medium": "var(--text-single-300-medium-font-family)",
        "title-h6": "var(--title-h6-font-family)",
        sans: [
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
      boxShadow: {
        "drop-shadow": "var(--drop-shadow)",
        "general-shadow-01": "var(--general-shadow-01)",
        "light-gray-gray-SM": "var(--light-gray-gray-SM)",
        "line-shadow": "var(--line-shadow)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
  darkMode: ["class"],
};
