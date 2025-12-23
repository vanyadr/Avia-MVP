import { action, makeAutoObservable } from "mobx";
import type { ServiceType } from "../types";

class UserStore {
   cart: ServiceType[] = [];

   constructor() {
      makeAutoObservable(this);
   }

   get totalPrice() {
      return this.cart.reduce((res, item) => (res += item.price), 0);
   }

   addToCart = action((service: ServiceType) => {
      const isInCart = this.cart.findIndex((item) => item.id === service.id) >= 0;

      if (!isInCart) {
         this.cart.push(service);
      }
   });
   isInCart = action((id: number) => this.cart.findIndex((item) => item.id === id) >= 0);
}

export const userStore = new UserStore();
