import React, { useState } from "react";
import axios from "axios";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Chip from "@mui/material/Chip";

function ChatSection() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [citations, setCitations] = useState([]);
  const [similarityScores, setSimilarityScores] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sessionId] = useState(() =>
    Math.random().toString(36).substring(2, 15)
  );

  const safeArray = (value) => (Array.isArray(value) ? value : []);

  const handleAsk = async () => {
    if (!question) return;
    setLoading(true);
    setError("");
    setAnswer("");
    try {
      const { data } = await axios.post("/api/chat", {
        question,
        session_id: sessionId,
      });
      setAnswer(data.answer || "");
      setCitations(safeArray(data.citations));
      setSimilarityScores(safeArray(data.similarity_scores));
      setHistory(safeArray(data.history));
    } catch (err) {
      setError("Chat failed: " + (err.response?.data?.detail || err.message));
    }
    setLoading(false);
  };

  return (
    <Box
      sx={{
        mb: 1,
        mt: 1,
        p: 2.25,
        borderRadius: 3,
        bgcolor: (theme) =>
          theme.palette.mode === "dark" ? "rgba(15,23,42,0.9)" : "grey.50",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
          gap: 2,
          mb: 2,
        }}
      >
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            Ask a question
          </Typography>
          <Typography variant="body2" color="text.secondary">
            The assistant will answer using only what it finds in your uploaded
            documents, with citations for transparency.
          </Typography>
        </Box>
        <Chip
          label="Step 2 · Chat with your doc"
          size="small"
          color="secondary"
          variant="outlined"
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "stretch", sm: "center" },
          gap: 2,
          mb: 2,
        }}
      >
        <TextField
          label="Ask anything about your document"
          variant="outlined"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === "Enter" && !loading && question) {
              handleAsk();
            }
          }}
          sx={{ flex: 1 }}
          size="small"
        />
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Button
            variant="contained"
            onClick={handleAsk}
            disabled={loading || !question}
          >
            Ask
          </Button>
          {loading && <CircularProgress size={22} />}
        </Box>
      </Box>

      {answer && (
        <Box
          sx={{
            p: 2,
            borderRadius: 3,
            mb: 2,
            bgcolor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(15,118,110,0.25)"
                : "rgba(22,163,74,0.06)",
          }}
        >
          <Typography
            variant="overline"
            sx={{ display: "block", mb: 0.5, letterSpacing: 1 }}
          >
            Answer
          </Typography>
          <Typography variant="body1" sx={{ mb: 1.25 }}>
            {answer}
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {citations.length > 0 && (
              <Typography
                variant="caption"
                color="secondary"
                sx={{ display: "block" }}
              >
                <b>Citations:</b> {citations.join(", ")}
              </Typography>
            )}
            {similarityScores.length > 0 && (
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block" }}
              >
                <b>Similarity:</b>{" "}
                {similarityScores
                  .map((s, i) =>
                    typeof s === "number"
                      ? `[#${i + 1}] ${s.toFixed(3)}`
                      : `[#${i + 1}] ${s}`
                  )
                  .join(", ")}
              </Typography>
            )}
          </Box>
        </Box>
      )}

      {error && (
        <Typography variant="body2" color="error" sx={{ mt: 1.5 }}>
          {error}
        </Typography>
      )}

      {history.length > 0 && (
        <Box sx={{ mt: 2 }}>
          <Typography
            variant="subtitle2"
            color="text.secondary"
            sx={{ mb: 1 }}
          >
            Session history
          </Typography>
          {history.map((h, idx) => (
            <Box
              key={idx}
              sx={{
                mb: 1.25,
                p: 1.25,
                borderRadius: 2,
                bgcolor: (theme) =>
                  theme.palette.mode === "dark" ? "grey.900" : "grey.100",
              }}
            >
              <Typography variant="body2" sx={{ mb: 0.5 }}>
                <b>Q:</b> {h.question}
              </Typography>
              <Typography variant="body2" sx={{ mb: 0.25 }}>
                <b>A:</b> {h.answer}
              </Typography>
              <Typography variant="caption" color="secondary">
                Citations: {safeArray(h.citations).join(", ") || "N/A"}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}

export default ChatSection;
