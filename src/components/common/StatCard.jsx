import { Card, CardContent, Typography, Box, Chip } from "@mui/material";
import { alpha } from "@mui/material";

function countColor(n) {
  if (n > 1000) return "#EF5350";
  if (n > 500) return "#FF9800";
  return "#4FC3F7";
}

export default function StatCard({ label, value, icon, gradient }) {
  const color = countColor(value ?? 0);

  return (
    <Card
      sx={{
        height: "100%",
        background: gradient,
        position: "relative",
        overflow: "hidden",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": { transform: "translateY(-4px)", boxShadow: "0 12px 40px rgba(0,0,0,0.4)" },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box>
            <Typography sx={{fontSize:"24px", fontWeight:"700"}}>{label}</Typography>

            <Typography variant="h4" sx={{ color }}>
              {value !== undefined ? value.toLocaleString() : "—"}
            </Typography>

            {value > 500 && (
              <Chip
                label={value > 1000 ? "High Volume" : "Elevated"}
                size="small"
                sx={{
                  mt: 1,
                  backgroundColor: alpha(color, 0.18),
                  color,
                }}
              />
            )}
          </Box>

          <Box>{icon}</Box>
        </Box>
      </CardContent>
    </Card>
  );
}