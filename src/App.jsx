import React, { useEffect } from 'react'
import { RouterProvider } from "react-router-dom";
import router from './router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { ToastContainer } from 'react-toastify';

import  { getTheme } from './theme';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { useThemeStore } from './store/themeStore';
import { useLangStore } from './store/langStore';
import i18n from './i18n';


const queryClient = new QueryClient();



export default function App() {
  const mode = useThemeStore((state) => state.mode);



const lang = useLangStore ((state)=> state.language);
const direction = lang == "ar" ? "rtl" : "ltr"
const theme = getTheme(mode,direction);
useEffect (()=>{
i18n.changeLanguage(lang);

document.documentElement.dir = lang == "ar" ? "rtl" : "ltr";
document.documentElement.lang=lang

},[lang,direction])

  return (
   <ThemeProvider theme={theme}>
     <QueryClientProvider client={queryClient}>
      <CssBaseline></CssBaseline>
  <RouterProvider router={router} />
   <ToastContainer />
  <ReactQueryDevtools initialIsOpen={false} />
  </QueryClientProvider>
   </ThemeProvider>
  )
}
