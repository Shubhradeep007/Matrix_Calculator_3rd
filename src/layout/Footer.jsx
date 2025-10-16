import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: "auto",
        backgroundColor: "#1976D2",
        color: "white",
        textAlign: "center",
       
      }}
    >
      <Typography variant="body1">
        © {new Date().getFullYear()} Shubhradeep Bose
      </Typography>
    </Box>
  );
};

export default Footer;
