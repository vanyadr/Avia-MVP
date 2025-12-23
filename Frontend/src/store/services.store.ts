import { action, makeAutoObservable, runInAction } from "mobx";
import axios from "axios";
import type { ServiceType } from "../types";

class ServicesStore {
   loading = false;
   error: string | null = null;

   services: ServiceType[] = [];

   constructor() {
      makeAutoObservable(this);
   }

   getAll = action(async () => {
      runInAction(() => {
         this.loading = true;
      });

      try {
         const { data } = await axios.get<ServiceType[]>("/Backend/services.json");

         runInAction(() => {
            this.services = data;
         });
      } catch (error) {
         let handleError = "";
         if (axios.isAxiosError(error)) {
            handleError = error.message;
         } else {
            handleError = "Возникла какая-то ошибка";
         }

         runInAction(() => {
            this.error = handleError;
         });
      } finally {
         runInAction(() => {
            this.loading = false;
         });
      }
   });
}

export const servicesStore = new ServicesStore();
