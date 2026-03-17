import { Box } from "@mui/material";
import { Bar } from "react-chartjs-2";

export default function BarChart({ data, options, isMobile }) {
  if (!data) return null;

  return (
    <Box sx={{ height: { xs: 260, md: 320 } }}>
      <Bar
        data={data}
        options={{
          ...options,
          indexAxis: isMobile ? "y" : "x",
          plugins: {
            ...options.plugins,
            legend: { display: false },
          },
          scales: {
            ...options.scales,
          },
        }}
      />
    </Box>
  );
}