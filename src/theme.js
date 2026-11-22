import { createTheme, Paper } from "@mui/material";

const lightPallete = {
  mode: "light",
  primary: {
    main: "#7C3AED",
    contrastText: "#FFFFFF",
  },
  background: {
    default: "#f7f7f7",
  },
  text: {
    primary: "#171010",
  },
};
const darkPallete = {
  mode : 'dark',
  primary : {
      main : "#fff",
  },
  background : {
   
  
  },
  text : {
    primary : "#f7f7f7"
  }
}

export const getTheme = (mode)=>{
  return createTheme ({
    palette:mode === 'light' ? lightPallete : darkPallete,
    typography: {
      button : {
        textTransform:"capitalize"
      }
    },
    shape : {
      borderRadius :20
    }
  })
}

