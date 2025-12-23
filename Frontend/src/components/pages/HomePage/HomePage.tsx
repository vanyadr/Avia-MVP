import { observer } from "mobx-react-lite";
import { servicesStore, userStore } from "../../../store";
import { useEffect } from "react";
import styles from "./styles.module.scss";
import { ServiceCard } from "../../dummies/ServiceCard";
import { Totals } from "../../widgets/Totals";

const HomePage = observer(() => {
   const { services, loading, error, getAll } = servicesStore;
   const { isInCart, addToCart } = userStore;

   useEffect(() => {
      getAll();
   }, [getAll]);

   return (
      <>
         <div className={styles.wrapper}>
            <section className={styles.services}>
               <ul className={styles.serviceList}>
                  {error ? (
                     <p>{error}</p>
                  ) : loading ? (
                     <p>Загрузка</p>
                  ) : services.length === 0 ? (
                     <p>Ничего не найдено</p>
                  ) : (
                     services.map((item) => (
                        <li key={item.id} className={styles.card}>
                           <ServiceCard
                              service={item}
                              onClick={(data) => addToCart(data)}
                              disabled={isInCart(item.id)}
                           />
                        </li>
                     ))
                  )}
               </ul>
               <div className={styles.totalsWrapper}>
                  <Totals className={styles.totals} />
               </div>
            </section>
         </div>
      </>
   );
});

export { HomePage };
