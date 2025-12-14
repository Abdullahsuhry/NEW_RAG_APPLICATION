import React, { useState } from "react";
import axios from "axios";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Chip from "@mui/material/Chip";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

function UploadSection() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage("");
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setMessage("");
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await axios.post("/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(res.data.message + ` (Chunks: ${res.data.chunks})`);
    } catch (err) {
      setMessage(
        "Upload failed: " + (err.response?.data?.detail || err.message)
      );
    }
    setLoading(false);
  };

  return (
    <Box
      sx={{
        mb: 4,
        p: 2.25,
        borderRadius: 3,
        bgcolor: (theme) =>
          theme.palette.mode === "dark" ? "rgba(15,23,42,0.8)" : "grey.50",
        border: (theme) =>
          `1px dashed ${
            theme.palette.mode === "dark"
              ? "rgba(148, 163, 184, 0.5)"
              : "rgba(148, 163, 184, 0.6)"
          }`,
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
            Upload PDF or Text File
          </Typography>
          <Typography variant="body2" color="text.secondary">
            We will safely chunk and embed your document so the chatbot can
            ground its answers in your content.
          </Typography>
        </Box>
        <Chip
          label="Step 1 · Ingest document"
          size="small"
          color="primary"
          variant="outlined"
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "stretch", sm: "center" },
          gap: 2,
        }}
      >
        <input
          type="file"
          accept=".pdf,.txt"
          onChange={handleFileChange}
          style={{ display: "none" }}
          id="file-upload"
        />
        <label htmlFor="file-upload">
          <Button
            variant="outlined"
            color="primary"
            startIcon={<CloudUploadIcon />}
            component="span"
          >
            Choose file
          </Button>
        </label>

        <Box sx={{ flex: 1, minHeight: 24 }}>
          {file ? (
            <Typography variant="body2" color="text.secondary">
              {file.name}
            </Typography>
          ) : (
            <Typography variant="body2" color="text.disabled">
              No file selected yet
            </Typography>
          )}
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Button
            variant="contained"
            onClick={handleUpload}
            disabled={loading || !file}
          >
            {loading ? "Uploading..." : "Upload & index"}
          </Button>
          {loading && <CircularProgress size={22} />}
        </Box>
      </Box>

      {message && (
        <Typography
          variant="body2"
          sx={{
            mt: 2,
            p: 1.25,
            borderRadius: 2,
            bgcolor: message.includes("failed")
              ? "error.light"
              : "success.light",
            color: message.includes("failed") ? "error.main" : "success.main",
          }}
        >
          {message}
        </Typography>
      )}
    </Box>
  );
}

export default UploadSection;
