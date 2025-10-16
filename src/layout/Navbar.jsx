import React, { useContext } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Tooltip,
} from "@mui/material";
import CalculateIcon from "@mui/icons-material/Calculate";
import MatrixContext from "../hooks/matrix/matrixContext";

const Navbar = () => {
  const { dispatch } = useContext(MatrixContext);

  const handleReset = () => {
    dispatch({ type: "RESET" });
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <CalculateIcon sx={{ mr: 1 }} />
        <Typography variant="h6" component="div">
          Matrix Calculator
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
