import React, { useState, useEffect, useMemo } from "react";
import {
  Box, Grid, Card, CardContent, Typography, Button,
  TextField, CircularProgress, Divider,
  useMediaQuery, useTheme, ThemeProvider,
  createTheme, CssBaseline
} from "@mui/material";

import RefreshIcon from "@mui/icons-material/Refresh";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import BarChartIcon from "@mui/icons-material/BarChart";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";

import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, PointElement,
  LineElement, Title, Tooltip as ChartTooltip, Legend, Filler,
} from "chart.js";

import { fetchAdmiAnalytics } from "./api/analytics";

import StatCard from "./components/common/StatCard";
import NoData from "./components/common/NoData";
import BarChart from "./components/charts/BarChart";
import LineChart from "./components/charts/LineChart";
import ProgramTable from "./components/common/ProgramTable";

ChartJS.register(
  CategoryScale, LinearScale, BarElement, PointElement,
  LineElement, Title, ChartTooltip, Legend, Filler
);

const ThemeProvi = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#4FC3F7" },
    background: { default: "#080E1A" },
  },
});

const CHART_DEFAULTS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { ticks: { color: "#8FA8C8" } },
    y: { ticks: { color: "#8FA8C8" } },
  },
};

export default function AdmissionDashboard() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const today = new Date().toISOString().split("T")[0];
  const thirtyAgo = new Date(Date.now() - 29 * 86400000).toISOString().split("T")[0];
  const [fromDate, setFromDate] = useState(thirtyAgo);
  const [toDate, setToDate] = useState(today);

  const loadData = async () => {
    setLoading(true);
    const result = await fetchAdmiAnalytics();
    setData(result);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const barChartData = useMemo(() => {
    if (!data?.programData) return null;

    const sorted = [...data.programData].sort(
      (a, b) => b.applications - a.applications
    );

    return {
      labels: sorted.map((p) => p.program),
      datasets: [{
        data: sorted.map((p) => p.applications),
        backgroundColor: sorted.map((p) =>
          p.applications > 1000
            ? "rgba(239,83,80,0.75)"
            : p.applications > 500
            ? "rgba(255,152,0,0.75)"
            : "rgba(79,195,247,0.75)"
        ),
        borderColor: sorted.map((p) =>
          p.applications > 1000 ? "#EF5350"
          : p.applications > 500 ? "#FF9800"
          : "#4FC3F7"
        ),
        borderWidth: 2,
        borderRadius: 8,
      }],
    };
  }, [data]);

  const filteredTrend = useMemo(() => {
    if (!data?.trendData) return [];
    return data.trendData.filter(
      (d) => d.date >= fromDate && d.date <= toDate
    );
  }, [data, fromDate, toDate]);

  const lineChartData = useMemo(() => {
    if (!filteredTrend.length) return null;

    return {
      labels: filteredTrend.map((d) => d.date.slice(5)),
      datasets: [{
        data: filteredTrend.map((d) => d.applications),
        borderColor: "#4FC3F7",
        backgroundColor: "rgba(79,195,247,0.08)",
        borderWidth: 2.5,
        tension: 0.4,
        fill: true,
      }],
    };
  }, [filteredTrend]);

  return (
    <ThemeProvider theme={ThemeProvi}>
      <CssBaseline />
      <Box p={3} sx={{ width: "100%"}}>

        <Box display="flex" justifyContent="space-between" mb={3}>
          <Typography variant="h5">Admission Analytics</Typography>
          <Button variant="contained" startIcon={<RefreshIcon />} onClick={loadData}>
            Refresh
          </Button>
        </Box>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 4, md: 4 }}>
            <StatCard label="Total" value={data?.summary.totalApplicantsData} icon={<PeopleAltOutlinedIcon />} />
          </Grid>
          <Grid size={{ xs: 12, sm: 4, md: 4 }}>
            <StatCard label="Verified" value={data?.summary.verifiedApplicantsData} icon={<CheckCircleOutlineIcon />} />
          </Grid>
          <Grid size={{ xs: 12, sm: 4, md: 4 }}>
            <StatCard label="Rejected" value={data?.summary.rejectedApplicantsData} icon={<CancelOutlinedIcon />} />
          </Grid>
        </Grid>

        <Grid container spacing={2} mt={2}>

          <Grid size={{ xs: 12,md: 6 }}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" gap={1} mb={2}>
                  <BarChartIcon />
                  <Typography sx={{fontSize:"24px", fontWeight:"700"}}>Applications by Program</Typography>
                </Box>

                {loading ? (
                  <CircularProgress />
                ) : !barChartData ? (
                  <NoData />
                ) : (
                  <BarChart data={barChartData} options={CHART_DEFAULTS} isMobile={isMobile} />
                )}
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12,md: 6 }}>
            <Card>
              <CardContent>

                <Box display="flex" alignItems="center" gap={1} mb={2}>
                  <TrendingUpIcon />
                  <Typography sx={{fontSize:"24px", fontWeight:"700"}}>Application Trend</Typography>
                </Box>

                <Box display="flex" gap={1} mb={2}>
                  <TextField
                    type="date"
                    size="small"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                  />
                  <TextField
                    type="date"
                    size="small"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                  />
                </Box>

                <Divider sx={{ mb: 2 }} />

                {loading ? (
                  <CircularProgress />
                ) : !lineChartData ? (
                  <NoData message="No data for selected range" />
                ) : (
                  <LineChart data={lineChartData} options={CHART_DEFAULTS} isMobile={isMobile} />
                )}
              </CardContent>
            </Card>
          </Grid>

        </Grid>


        {/* TABLE */}
        {!loading && <ProgramTable data={data} />}

      </Box>
    </ThemeProvider>
  );
}