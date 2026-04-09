export function useColors() {
  return {
    background: {
      primary: "bg-[var(--bg-primary)]",
      secondary: "bg-[var(--bg-secondary)]",
      accent: "bg-[var(--bg-accent)]",
      special: "bg-[var(--bg-special)]",

      heroPrimary: "bg-[var(--hero-primary)]",
      heroPrimaryFaded: "bg-[var(--hero-primary-faded)]",
      heroSecondary: "bg-[var(--hero-secondary)]",
      heroSecondaryFaded: "bg-[var(--hero-secondary-faded)]",
    },

    text: {
      primary: "text-[var(--text-primary)]",
      secondary: "text-[var(--text-secondary)]",
      special: "text-[var(--text-special)]",
      black: "text-[var(--text-black)]",
    },

    border: {
      default: "border border-[var(--border-default)]",
      faded: "border border-[var(--border-faded)]",
      green: "border border-[var(--border-green)]",
      special: "border border-[var(--border-special)]",

      thick: "border-2 border-[var(--border-default)]",
      specialThick: "border-2 border-[var(--border-special)]",
    },

    accent: {
      primary: "accent-[var(--accent-primary)]",
      secondary: "accent-[var(--accent-secondary)]",
      special: "accent-[var(--accent-special)]",
    },

    hover: {
      special: "hover:bg-[var(--hover-special)]",
      textSpecial: "hover:text-[var(--text-special)]",
      primary: "hover:text-[var(--hover-primary)]"
    },
  };
}