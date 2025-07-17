import Image from "next/image";

const Logo = ({ className }: { className?: string }) => (
  <Image
    src="/assets/logo4.png"
    alt="Asbae Logo"
    width={120}
    height={120}
    className={`${className} rounded-full drop-shadow-lg shadow-2xl shadow-primary/30`}
    data-ai-hint="logo"
  />
);

export default Logo;
