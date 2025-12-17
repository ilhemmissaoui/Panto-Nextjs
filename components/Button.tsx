import Image from "next/image";
import btnIcon from "@/public/images/button-icon.png";
import { BUTTON_BASE, BUTTON_PRIMARY } from "@/utils/tailwind-variables";

type ButtonProps = {
  text: string;
};

const Button = ({ text }: ButtonProps) => {
  return (
    <button className={`${BUTTON_BASE} ${BUTTON_PRIMARY}`}>
      {text}
      <Image src={btnIcon} alt="Button Icon" width={16} height={16} />
    </button>
  );
};

export default Button;
