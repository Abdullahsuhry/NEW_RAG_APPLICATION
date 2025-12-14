

import React from "react";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';


function ThemeSwitch({ darkMode, setDarkMode }) {
  return (
    <Card elevation={1} sx={{ mb: 2, borderRadius: 3, bgcolor: 'background.paper' }}>
      <CardContent>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {darkMode ? <Brightness4Icon color="primary" /> : <Brightness7Icon color="warning" />}
          <Typography variant="body2" sx={{ mr: 1 }}>
            {darkMode ? "Dark" : "Light"} Mode
          </Typography>
          <Switch checked={darkMode} onChange={() => setDarkMode((prev) => !prev)} />
        </Box>
      </CardContent>
    </Card>
  );
}

export default ThemeSwitch;
