/** Home FAQ — also emitted as FAQPage JSON-LD. Plain text answers only. */
export const faqs = [
  {
    question: "Is Logoforge free?",
    answer:
      "Yes. The logo set and its tooling are open source on GitHub (MIT), built on CC0 sources (Simple Icons and gilbarbara/logos). No account, no paywall.",
  },
  {
    question: "Can I use these logos in my product?",
    answer:
      "Logos are trademarks of their owners. Using one to refer to that product — an integrations page, a \"built with\" section, a sign-in button — is the typical case. Check the brand's own guidelines, linked on each logo page, before anything more.",
  },
  {
    question: "How is this different from copying an SVG?",
    answer:
      "Each logo installs as a typed React component with color and mono variants and automatic dark mode, straight into your codebase with the shadcn CLI. You own the file; there is no package to keep updated.",
  },
  {
    question: "How does dark mode work?",
    answer:
      "Near-black marks such as GitHub or Vercel get a light variant, and the component switches with your dark class. Mono renders in currentColor, so it follows your text color everywhere.",
  },
  {
    question: "A logo is missing or outdated. What now?",
    answer:
      "Open an issue or a pull request on GitHub with the official source of the artwork. New logos go through the same optimization and licence checks as the rest of the set.",
  },
  {
    question: "I own a brand shown here and want it removed.",
    answer:
      "Write to us from an address at your company's domain with the logo page URL. Removal requests are handled within 72 hours, no questions asked.",
  },
];
