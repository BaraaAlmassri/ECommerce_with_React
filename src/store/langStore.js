import { create } from "zustand";

export const useLangStore = create((set,get)=> ({

      language : localStorage.getItem("language") || "en",

      toggleLang : ()=>{
        const newLang =get().language == "en" ? "ar" : "en" ;
        localStorage.setItem("language" , newLang) ;

        set({language : newLang});
      }

}))