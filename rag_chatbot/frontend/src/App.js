import React, { useState, useEffect } from "react";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import ThemeSwitch from "./components/ThemeSwitch";
import UploadSection from "./components/UploadSection";
import ChatSection from "./components/ChatSection";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? "dark" : "light",
          primary: {
            main: "#1976d2",
          },
          secondary: {
            main: "#ff6b6b",
          },
          background: {
            default: darkMode ? "#050816" : "#f3f6fb",
            paper: darkMode ? "#0b1020" : "#ffffff",
          },
        },
        shape: {
          borderRadius: 18,
        },
      }),
    [darkMode]
  );

  if (!mounted) {
    return (
      <div style={{ padding: "24px", textAlign: "center", fontFamily: "system-ui" }}>
        Loading RAG Chatbot...
      </div>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          py: 4,
          px: 2,
          background:
            "radial-gradient(circle at 0% 0%, rgba(129, 212, 250, 0.25), transparent 55%), radial-gradient(circle at 100% 100%, rgba(255, 171, 145, 0.3), transparent 55%)",
        }}
      >
        <Container maxWidth="md">
          <Paper
            elevation={6}
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: 4,
              backdropFilter: "blur(16px)",
              border: (theme) =>
                `1px solid ${theme.palette.mode === "dark" ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.06)"}`,
              boxShadow: (theme) =>
                theme.palette.mode === "dark"
                  ? "0 24px 60px rgba(15,23,42,0.9)"
                  : "0 22px 45px rgba(15,23,42,0.18)",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                mb: 2,
                gap: 2,
              }}
            >
              <Box>
                <Typography
                  variant="h3"
                  component="h1"
                  sx={{
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                    mb: 0.5,
                  }}
                >
                  RAG Chatbot
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ maxWidth: 420 }}
                >
                  Upload your notes or PDFs and ask questions with AI-powered
                  answers, grounded in your own documents and shown with
                  citations.
                </Typography>
              </Box>
              <ThemeSwitch darkMode={darkMode} setDarkMode={setDarkMode} />
            </Box>

            <Divider sx={{ my: 2 }} />

            <UploadSection />
            <ChatSection />
          </Paper>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
