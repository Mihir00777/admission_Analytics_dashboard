import { Box } from "@mui/material";
import { Line } from "react-chartjs-2";

export default function LineChart({ data, options, isMobile }) {
  if (!data) return null;

  return (
    <Box sx={{ height: { xs: 240, md: 290 } }}>
      <Line
        data={data}
        options={{
          ...options,
          plugins: {
            ...options.plugins,
            legend: { display: false },
          },
          scales: {
            ...options.scales,
            x: {
              ...options.scales?.x,
              ticks: {
                ...options.scales?.x?.ticks,
                maxTicksLimit: isMobile ? 5 : 10,
              },
            },
          },
        }}
      />
    </Box>
  );
}