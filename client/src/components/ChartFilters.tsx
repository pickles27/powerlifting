import Stack from "@mui/material/Stack";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import ToggleButton from "@mui/material/ToggleButton";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import InputLabel from "@mui/material/InputLabel";

export interface FilterConfig {
  type: "equipment" | "sex" | "event" | "federation" | "weightClass";
  value: string | null;
  onChange: (value: string | null) => void;
  options?: string[];
}

interface ChartFiltersProps {
  filters: FilterConfig[];
}

const EQUIPMENT_OPTIONS = ["Raw", "Wraps", "Single_ply", "Multi_ply"];
const EQUIPMENT_DISPLAY: Record<string, string> = {
  Raw: "Raw",
  Wraps: "Wraps",
  Single_ply: "Single-ply",
  Multi_ply: "Multi-ply",
};

const SEX_OPTIONS = ["M", "F", "Mx"];
const EVENT_OPTIONS = ["SBD", "S", "B", "D"];

export const ChartFilters = ({ filters }: ChartFiltersProps) => {
  return (
    <Stack direction="row" gap={1} flexWrap="wrap" alignItems="center">
      {filters.map((filter) => {
        if (
          filter.type === "equipment" ||
          filter.type === "sex" ||
          filter.type === "event"
        ) {
          const options =
            filter.type === "equipment"
              ? EQUIPMENT_OPTIONS
              : filter.type === "sex"
              ? SEX_OPTIONS
              : EVENT_OPTIONS;

          const label =
            filter.type === "equipment"
              ? "Equipment"
              : filter.type === "sex"
              ? "Sex"
              : "Event";

          return (
            <Stack key={filter.type} direction="row" alignItems="center" gap={0.5}>
              <ToggleButtonGroup
                value={filter.value}
                exclusive
                size="small"
                onChange={(_e, newValue) => {
                  // newValue is null when clicking the active toggle (deselect)
                  filter.onChange(newValue);
                }}
                aria-label={label}
              >
                {options.map((opt) => (
                  <ToggleButton key={opt} value={opt} aria-label={opt}>
                    {filter.type === "equipment"
                      ? EQUIPMENT_DISPLAY[opt]
                      : opt}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </Stack>
          );
        }

        if (filter.type === "federation" || filter.type === "weightClass") {
          const label =
            filter.type === "federation" ? "Federation" : "Weight Class";
          const inputLabelId = `${filter.type}-label`;

          return (
            <FormControl key={filter.type} size="small" sx={{ minWidth: 140 }}>
              <InputLabel id={inputLabelId}>{label}</InputLabel>
              <Select
                labelId={inputLabelId}
                value={filter.value ?? ""}
                label={label}
                onChange={(e) => {
                  filter.onChange(e.target.value || null);
                }}
              >
                <MenuItem value="">
                  <em>All</em>
                </MenuItem>
                {(filter.options ?? []).map((opt) => (
                  <MenuItem key={opt} value={opt}>
                    {opt}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          );
        }

        return null;
      })}
    </Stack>
  );
};
