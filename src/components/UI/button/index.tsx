import type {IProps} from "./button.type"

const Button = ({ type,text,className,children,...rest}: IProps) => {
  return (
    <button type={type} className={`${className} font-body text-m font-medium px-6 py-2  tracking-wide break-all bg-primary  hover:bg-surface rounded-lg`} {...rest}>
      {text||children}
    </button>
  );
};

export default Button;