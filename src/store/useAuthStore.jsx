import { create } from "zustand";

export const useAuthStore = create((set)=>({
    token : localStorage.getItem('token'),
    
    login:(newToken)=>{
        localStorage.setItem('token' , newToken);
        set({token:newToken})
    } , 

    logout:(queryClient)=>{
        localStorage.removeItem('token');
        set({token:null})
        queryClient.removeQueries({queryKey:['profile']});
        queryClient.removeQueries({queryKey:['cart']});
    }
}))
