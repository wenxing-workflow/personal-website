import { Linkedin, Mail, GraduationCap } from "lucide-react";
import { SiGooglescholar } from "react-icons/si";

const ICONS = {
  scholar: SiGooglescholar,
  linkedin: Linkedin,
  email: Mail,
  // fallback for an academic profile
  cv: GraduationCap,
};

// Renders a row of social links. `variant` switches the wrapper/item classes so
// the same data drives the intro row and the contacts "social-squares" row.
export default function SocialIcons({ links, variant = "links", only }) {
  const wrapClass = variant === "squares" ? "social-squares" : "social-links";
  const itemClass = variant === "squares" ? "social-square" : "social-icon";
  const list = only ? links.filter((s) => only.includes(s.type)) : links;
  return (
    <div className={wrapClass}>
      {list.map((s) => {
        const Icon = ICONS[s.type] || Mail;
        return (
          <a
            key={s.type}
            href={s.url}
            target={s.type === "email" ? undefined : "_blank"}
            rel="noopener noreferrer"
            className={itemClass}
            aria-label={s.label}
          >
            <Icon size={variant === "squares" ? 22 : 20} />
          </a>
        );
      })}
    </div>
  );
}
