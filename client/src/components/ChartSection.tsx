import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";

interface ChartSectionProps {
  title: string;
  subtitle?: string;
  filters?: React.ReactNode;
  loading: boolean;
  error?: unknown;
  empty?: boolean;
  children: React.ReactNode;
}

export const ChartSection = ({
  title,
  subtitle,
  filters,
  loading,
  error,
  empty,
  children,
}: ChartSectionProps) => {
  return (
    <Box component="section" width="100%">
      <Stack gap={1} mb={2}>
        <Typography variant="h5">{title}</Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        )}
        {filters && <Box>{filters}</Box>}
      </Stack>

      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: 200,
          }}
        >
          <CircularProgress />
        </Box>
      ) : error ? (
        <Typography color="error">Failed to load data</Typography>
      ) : empty ? (
        <Typography color="text.secondary">No data available</Typography>
      ) : (
        children
      )}
    </Box>
  );
};
