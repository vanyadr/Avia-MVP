import type { ReactNode } from "react";
import styles from "./styles.module.scss";

interface Props {
   className?: string;
   children: ReactNode;
}

const Container = ({ children, className }: Props) => {
   return <div className={`${styles.container} ${className ?? ""}`}>{children}</div>;
};

export { Container };
