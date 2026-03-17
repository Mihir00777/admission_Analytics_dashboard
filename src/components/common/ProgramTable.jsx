import { Card, CardContent, Typography, Divider, Box, Chip } from "@mui/material";
import { alpha } from "@mui/material";

function countColor(n) {
  if (n > 1000) return "#EF5350";
  if (n > 500) return "#FF9800";
  return "#4FC3F7";
}

export default function ProgramTable({ data }) {
  if (!data?.programData) return null;

  return (
    <Card sx={{ mt: 3 }}>
      <CardContent sx={{ p: 3 }}>
        <Typography sx={{ mb: 2, fontSize:"24px", fontWeight:"700" }}>
          Highlight counts
        </Typography>

        <Divider sx={{ mb: 2, borderColor: "rgba(79,195,247,0.1)" }} />

        <Box sx={{ overflowX: "auto" }}>
          <Box
            component="table"
            sx={{
              width: "100%",
              borderCollapse: "collapse",
              "& th, & td": {
                textAlign: "left",
                py: 1.5,
                px: 2,
                fontSize: "0.875rem",
              },
              "& th": {
                color: "text.secondary",
                fontWeight: 600,
                fontSize: "0.75rem",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                borderBottom: "1px solid rgba(79,195,247,0.1)",
              },
              "& tr:not(:last-child) td": {
                borderBottom: "1px solid rgba(79,195,247,0.06)",
              },
              "& tr:hover td": {
                backgroundColor: "rgba(79,195,247,0.03)",
              },
            }}
          >
            <thead>
              <tr>
                <th>Program</th>
                <th>Applications</th>
                <th>Status</th>
                <th>Share</th>
              </tr>
            </thead>

            <tbody>
              {[...data.programData]
                .sort((a, b) => b.applications - a.applications)
                .map((row) => {
                  const pct = (
                    (row.applications / data.summary.totalApplicantsData) *
                    100
                  ).toFixed(1);

                  const color = countColor(row.applications);

                  return (
                    <tr key={row.program}>
                      <td>
                        <Typography
                          variant="body2"
                          sx={{ color: "text.primary", fontWeight: 600 }}
                        >
                          {row.program}
                        </Typography>
                      </td>

                      <td>
                        <Typography
                          variant="body2"
                          sx={{ color, fontWeight: 700 }}
                        >
                          {row.applications.toLocaleString()}
                        </Typography>
                      </td>

                      <td>
                        <Chip
                          label={
                            row.applications > 1000
                              ? "High Volume"
                              : row.applications > 500
                              ? "Elevated"
                              : "Normal"
                          }
                          size="small"
                          sx={{
                            backgroundColor: alpha(color, 0.15),
                            color,
                            fontWeight: 700,
                            fontSize: "0.7rem",
                            height: 22,
                          }}
                        />
                      </td>

                      <td>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                          }}
                        >
                          <Box
                            sx={{
                              flex: 1,
                              maxWidth: 120,
                              height: 6,
                              borderRadius: 3,
                              backgroundColor: "rgba(79,195,247,0.1)",
                            }}
                          >
                            <Box
                              sx={{
                                width: `${pct}%`,
                                height: "100%",
                                borderRadius: 3,
                                backgroundColor: color,
                              }}
                            />
                          </Box>

                          <Typography
                            variant="caption"
                            sx={{ color: "text.secondary", minWidth: 36 }}
                          >
                            {pct}%
                          </Typography>
                        </Box>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}