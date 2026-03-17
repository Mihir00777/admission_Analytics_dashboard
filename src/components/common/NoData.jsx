import { Box, Typography } from "@mui/material";

export default function NoData({ message = "No data found." }) {
  return (
    <Box
      sx={{
        height: 260,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "text.secondary",
        gap: 1.5,
      }}
    >
      <Typography variant="body2">{message}</Typography>
    </Box>
  );
}