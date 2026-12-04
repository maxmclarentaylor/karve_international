import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import RequirementCard from "@/components/requirement-card";
import type { Requirement, RequirementPatch } from "@/lib/requirements";

type TriageColumnProps = {
  label: string;
  requirements: Requirement[];
  onChange: (id: string, patch: RequirementPatch) => void;
};

export default function TriageColumn({
  label,
  requirements,
  onChange,
}: TriageColumnProps) {
  const headingId = `column-${label.toLowerCase().replaceAll(" ", "-")}`;

  return (
    <Box
      component="section"
      aria-labelledby={headingId}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
        minWidth: 0,
        p: 1.5,
        borderRadius: 2,
        bgcolor: "#e6ebf1",
      }}
    >
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "baseline" }}
      >
        <Typography id={headingId} component="h2" variant="subtitle1">
          {label}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {requirements.length}
        </Typography>
      </Stack>
      <Stack spacing={1.5}>
        {requirements.map((requirement) => (
          <RequirementCard
            key={requirement.id}
            requirement={requirement}
            onChange={onChange}
          />
        ))}
        {requirements.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            No requirements
          </Typography>
        ) : null}
      </Stack>
    </Box>
  );
}
