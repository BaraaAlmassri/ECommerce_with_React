import { createTheme } from "@mui/material";

const lightPallete = {
  mode: "light",
  primary: {
    main: "#0F766E",
    dark: "#005C55",
    contrastText: "#FFFFFF",
  },
  secondary: { main: "#F59E8B", dark: "#904B3C", contrastText: "#172B3A" },
  warning: { main: "#F4B740" },
  background: { default: "#F6F9FF", paper: "#FFFFFF", section: "#ECF5FF", image: "#E1F0FF", alternate: "#D0E5F9" },
  divider: "#E2E8F0",
  text: {
    primary: "#172B3A",
    secondary: "#3E4947",
  },
};
const darkPallete = {
  mode : 'dark',
  primary : {
      main : "#60C6BA",
      dark : "#0F766E",
      contrastText : "#102522",
  },
  secondary: { main: "#F59E8B", dark: "#904B3C", contrastText: "#172B3A" },
  warning: { main: "#F4B740" },
  background: { default: "#101D27", paper: "#172B3A", section: "#142633", image: "#203847", alternate: "#294656" },
  divider: "#344C59",
  text : {
    primary : "#F1F6FA",
    secondary : "#B9CBCF"
  }
}

export const getTheme = (mode,direction)=>{
  return createTheme ({
    direction : direction,
    palette:mode === 'light' ? lightPallete : darkPallete,
    typography: {
      button : {
        textTransform:"capitalize"
      }, 
      fontFamily: direction == "rtl" ? 'Cairo, sans-serif' : 'Poppins, sans-serif',
      h2: { fontWeight:700 },
      h5: { fontWeight:700, letterSpacing:'-0.025em' },
      h6: { fontWeight:700 },
    },
    shape : {
      borderRadius :16
    },
    components: {
      MuiButton: { styleOverrides: { root: { borderRadius:10, fontWeight:600 }, contained: { boxShadow:'none' } } },
      MuiCard: { styleOverrides: { root: { backgroundImage:'none' } } },
      MuiRating: { styleOverrides: { iconFilled: ({theme})=>({color:theme.palette.warning.main}) } }
    }
  })
}

