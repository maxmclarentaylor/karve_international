"use client";

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import {
  PRIORITY_OPTIONS,
  STATUS_OPTIONS,
  formatReceivedDate,
  priorityColors,
  type Requirement,
  type RequirementPatch,
  type RequirementStatus,
} from "@/lib/requirements";

type RequirementCardProps = {
  requirement: Requirement;
  onChange: (id: string, patch: RequirementPatch) => void;
};

function editableString(value: string): string | null {
  return value === "" ? null : value;
}

export default function RequirementCard({
  requirement,
  onChange,
}: RequirementCardProps) {
  const titleId = `${requirement.id}-title`;

  return (
    <Card component="article" aria-labelledby={titleId} variant="outlined">
      <CardContent sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        <Typography
          variant="caption"
          component="p"
          sx={{
            fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
            letterSpacing: "0.04em",
          }}
        >
          {requirement.id}
        </Typography>
        <TextField
          id={titleId}
          label="Title"
          value={requirement.title ?? ""}
          placeholder="Add title"
          multiline
          minRows={2}
          fullWidth
          size="small"
          onChange={(event) => {
            onChange(requirement.id, {
              title: editableString(event.target.value),
            });
          }}
        />
        <TextField
          label="Department"
          value={requirement.department ?? ""}
          placeholder="Add department"
          fullWidth
          size="small"
          onChange={(event) => {
            onChange(requirement.id, {
              department: editableString(event.target.value),
            });
          }}
        />
        <Stack
          direction="row"
          spacing={1}
          sx={{ justifyContent: "space-between", alignItems: "center" }}
        >
          {requirement.priority === null ? (
            <TextField
              select
              label="Priority"
              value=""
              size="small"
              sx={{ minWidth: 120 }}
              slotProps={{ inputLabel: { shrink: true } }}
              onChange={(event) => {
                onChange(requirement.id, {
                  priority: Number(event.target.value),
                });
              }}
            >
              <MenuItem value="" disabled>
                Select
              </MenuItem>
              {PRIORITY_OPTIONS.map((priority) => (
                <MenuItem key={priority} value={String(priority)}>
                  {priority}
                </MenuItem>
              ))}
            </TextField>
          ) : (
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Typography variant="body2" color="text.secondary">
                Priority
              </Typography>
              <Chip
                label={requirement.priority}
                size="small"
                sx={{
                  ...priorityColors(requirement.priority),
                  fontWeight: 700,
                  minWidth: 32,
                }}
              />
            </Stack>
          )}
          <Stack sx={{ alignItems: "flex-end" }}>
            <Typography variant="caption" color="text.secondary">
              Received
            </Typography>
            <Typography
              variant="body2"
              component="time"
              dateTime={requirement.receivedAt}
            >
              {formatReceivedDate(requirement.receivedAt)}
            </Typography>
          </Stack>
        </Stack>
        {requirement.status === null ? (
          <TextField
            select
            label="Status"
            value=""
            size="small"
            fullWidth
            slotProps={{ inputLabel: { shrink: true } }}
            onChange={(event) => {
              onChange(requirement.id, {
                status: event.target.value as RequirementStatus,
              });
            }}
          >
            <MenuItem value="" disabled>
              Select
            </MenuItem>
            {STATUS_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        ) : null}
      </CardContent>
    </Card>
  );
}
