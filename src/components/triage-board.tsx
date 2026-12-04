"use client";

import { useCallback, useEffect, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import TriageColumn from "@/components/triage-column";
import { BOARD_COLUMNS } from "@/lib/board";
import {
  parseRequirements,
  type Requirement,
  type RequirementPatch,
} from "@/lib/requirements";

export default function TriageBoard() {
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadRequirements = useCallback(async (signal?: AbortSignal) => {
    const response = await fetch("/api/requirements", { signal });

    if (!response.ok) {
      throw new Error("Requirements could not be loaded.");
    }

    const body: unknown = await response.json();
    return parseRequirements(body);
  }, []);

  const applyRequirements = useCallback((nextRequirements: Requirement[]) => {
    setRequirements(nextRequirements);
    setErrorMessage(null);
    setIsLoading(false);
  }, []);

  const showLoadError = useCallback((error: unknown) => {
    if (error instanceof Error && error.name === "AbortError") {
      return;
    }

    setErrorMessage("Requirements could not be loaded.");
    setIsLoading(false);
  }, []);

  const retryLoad = useCallback(() => {
    setIsLoading(true);
    setErrorMessage(null);
    void loadRequirements().then(applyRequirements).catch(showLoadError);
  }, [applyRequirements, loadRequirements, showLoadError]);

  useEffect(() => {
    const controller = new AbortController();

    void loadRequirements(controller.signal)
      .then(applyRequirements)
      .catch(showLoadError);

    return () => {
      controller.abort();
    };
  }, [applyRequirements, loadRequirements, showLoadError]);

  const updateRequirement = useCallback((id: string, patch: RequirementPatch) => {
    setRequirements((current) =>
      current.map((requirement) =>
        requirement.id === id ? { ...requirement, ...patch } : requirement,
      ),
    );
  }, []);

  return (
    <Box
      component="main"
      sx={{
        width: "100%",
        maxWidth: 1440,
        mx: "auto",
        px: { xs: 2, md: 3 },
        py: 3,
      }}
    >
      <Stack spacing={0.5} sx={{ mb: 3 }}>
        <Typography component="h1" variant="h4">
          Requirements triage
        </Typography>
        <Typography color="text.secondary">Corran</Typography>
      </Stack>
      {isLoading ? (
        <Stack
          direction="row"
          spacing={1.5}
          role="status"
          sx={{ alignItems: "center" }}
        >
          <CircularProgress size={22} aria-hidden />
          <Typography>Loading requirements</Typography>
        </Stack>
      ) : null}
      {errorMessage ? (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={retryLoad}>
              Try again
            </Button>
          }
        >
          {errorMessage}
        </Alert>
      ) : null}
      {!isLoading && !errorMessage ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 2,
            alignItems: "start",
            "@media (min-width: 720px)": {
              gridTemplateColumns: "1fr 1fr",
            },
            "@media (min-width: 1000px)": {
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            },
          }}
        >
          {BOARD_COLUMNS.map((column) => (
            <TriageColumn
              key={column.key}
              label={column.label}
              requirements={requirements.filter((requirement) =>
                column.matches(requirement.status),
              )}
              onChange={updateRequirement}
            />
          ))}
        </Box>
      ) : null}
    </Box>
  );
}
