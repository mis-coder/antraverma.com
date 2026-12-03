import { metaData, socialLinks } from "app/lib/config";
import type { IconType } from "react-icons";
import { FaLinkedinIn } from "react-icons/fa6";
import { TbMailFilled } from "react-icons/tb";

const YEAR = new Date().getFullYear();

type SocialLinkProps = {
  href: string;
  icon: IconType;
  label: string;
};

function SocialLink({ href, icon: Icon, label }: SocialLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-ink transition-opacity hover:opacity-70"
    >
      <Icon />
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="w-full">
      <div className="mx-auto flex w-full max-w-[680px] items-center justify-between px-4 pb-12 pt-16 text-sm text-muted">
        <small>
          <time>&copy; {YEAR}</time> {metaData.title}
        </small>
        <div className="flex gap-3.5 text-lg">
          <SocialLink
            href={socialLinks.linkedin}
            icon={FaLinkedinIn}
            label="LinkedIn"
          />
          <SocialLink
            href={socialLinks.email}
            icon={TbMailFilled}
            label="Email"
          />
        </div>
      </div>
    </footer>
  );
}
