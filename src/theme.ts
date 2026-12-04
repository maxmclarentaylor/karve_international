"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    background: {
      default: "#f4f6f8",
    },
    primary: {
      main: "#1f4e79",
    },
    text: {
      primary: "#1a1c1e",
    },
  },
  typography: {
    fontFamily: "var(--font-geist-sans), Helvetica, Arial, sans-serif",
  },
  shape: {
    borderRadius: 8,
  },
});

export default theme;
