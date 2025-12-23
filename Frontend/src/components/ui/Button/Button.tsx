import type { ReactNode } from "react";
import styles from "./styles.module.scss";

interface Props {
   className?: string;
   onClick?: () => void;
   disabled?: boolean;
   children: ReactNode;
}

const Button = ({children, className, onClick = () => {}, disabled = false}: Props) => {
   return (
      <button className={`${styles.button} ${className ?? ""}`} type="button" onClick={onClick} disabled={disabled}>
         {children}
      </button>
   );
};

export { Button };
