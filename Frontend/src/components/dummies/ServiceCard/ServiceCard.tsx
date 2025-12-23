import type { ServiceType } from "../../../types";
import { Container } from "../../layouts/Container";
import { Button } from "../../ui/Button";
import styles from "./styles.module.scss";

interface Props {
   className?: string;
   service: ServiceType;
   onClick: (data: ServiceType) => void;
   disabled?: boolean;
}

const ServiceCard = ({ className, service, onClick, disabled = false }: Props) => {
   return (
      <Container className={`${className ?? ""}`}>
         <div className={styles.cardInner}>
            <h3 className={styles.title}>{service.name}</h3>
            <div className={styles.priceBlock}>
               <span className={styles.price}>{service.price} руб.</span>
               <Button onClick={() => onClick(service)} disabled={disabled}>
                  В корзину
               </Button>
            </div>
         </div>
      </Container>
   );
};

export { ServiceCard };
