import React, { useState, useEffect } from "react";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import ThemeSwitch from "./components/ThemeSwitch";
import UploadSection from "./components/UploadSection";
import ChatSection from "./components/ChatSection";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("App component mounted");
  }, []);

  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: {
        main: "#1976d2",
      },
      secondary: {
        main: "#dc004e",
      },
    },
  });

  if (error) {
    return (
      <div style={{ padding: "20px", fontFamily: "Arial" }}>
        <h1>Error loading application</h1>
        <p>{error.toString()}</p>
      </div>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              RAG Chatbot
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Upload documents and ask questions with AI-powered answers and citations
            </Typography>
          </Box>
          
          <ThemeSwitch darkMode={darkMode} setDarkMode={setDarkMode} />
          <UploadSection />
          <ChatSection />
        </Paper>
      </Container>
    </ThemeProvider>
  );
}

export default App;
