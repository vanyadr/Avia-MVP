import { observer } from "mobx-react-lite";
import { userStore } from "../../../store";
import styles from "./styles.module.scss";
import { Button } from "../../ui/Button";
import { Container } from "../../layouts/Container";

interface Props {
   className?: string;
}

const Totals = observer(({ className }: Props) => {
   const { cart, totalPrice } = userStore;

   return (
      <Container className={`${className ?? ""}`}>
         <div className={styles.info}>
            <ul className={styles.cartList}>
               {cart.length > 0 ? (
                  cart.map((item) => (
                     <li className={styles.cartItem} key={item.id}>
                        <span>{item.name}</span>
                        <span>{item.price}</span>
                     </li>
                  ))
               ) : (
                  <li>В корзине пусто!</li>
               )}
            </ul>
            <div className={styles.total}>
               <span>Итого: </span>
               <span>{totalPrice} руб.</span>
            </div>
         </div>
         <Button className={styles.button}>Оформить заказ</Button>
      </Container>
   );
});

export { Totals };
