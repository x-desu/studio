import Image from "next/image";

const Logo = ({ className }: { className?: string }) => (
  <Image
    src="https://placehold.co/100x100.png"
    alt="Asbae Logo"
    width={100}
    height={100}
    className={className}
    data-ai-hint="logo"
  />
);

export default Logo;
