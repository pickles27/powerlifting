import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import type { LeaderboardEntry } from "../../../__generated__/graphql";

interface TopLiftersTableProps {
  data: LeaderboardEntry[];
}

export const TopLiftersTable = ({ data }: TopLiftersTableProps) => {
  return (
    <TableContainer component={Paper} variant="outlined">
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Name</TableCell>
            <TableCell align="right">Total (kg)</TableCell>
            <TableCell align="right">Dots</TableCell>
            <TableCell align="right">Bodyweight (kg)</TableCell>
            <TableCell>Equipment</TableCell>
            <TableCell>Meet</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((entry, index) => (
            <TableRow key={`${entry.name}-${entry.date}-${index}`} hover>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{entry.name}</TableCell>
              <TableCell align="right">{entry.total.toFixed(2)}</TableCell>
              <TableCell align="right">
                {entry.dots != null ? entry.dots.toFixed(2) : "—"}
              </TableCell>
              <TableCell align="right">
                {entry.bodyweightKg != null
                  ? entry.bodyweightKg.toFixed(2)
                  : "—"}
              </TableCell>
              <TableCell>
                {entry.equipment?.replace("_", "-") ?? "—"}
              </TableCell>
              <TableCell>{entry.meetName}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
