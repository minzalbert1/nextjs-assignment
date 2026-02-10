"use client";

import { useState } from "react";
import { Container, Card, Typography, Button, Stepper, Step, StepLabel, Box } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";

const steps = ["Welcome", "Get Started"];

export default function OnboardingPage() {
  const [activeStep, setActiveStep] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (activeStep === 0) {
      setActiveStep(1);
    } else {
      router.push("/login");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Card sx={{ mt: 4, p: 4, textAlign: "center" }}>
        {activeStep === 0 && (
          <>
            <Image
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="Welcome"
              width={300}
              height={200}
              style={{ marginBottom: 20 }}
            />
            <Typography variant="h5" gutterBottom>
              Welcome to Our App
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Manage your tasks easily and stay productive every day.
            </Typography>
          </>
        )}

        {activeStep === 1 && (
          <>
            <Image
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
              alt="Get Started"
              width={300}
              height={200}
              style={{ marginBottom: 20 }}
            />
            <Typography variant="h5" gutterBottom>
              Ready to Get Started?
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Login or create an account to continue.
            </Typography>
          </>
        )}

        <Box sx={{ mt: 4 }}>
          <Button variant="contained" onClick={handleNext}>
            {activeStep === 0 ? "Next" : "Get Started"}
          </Button>
        </Box>
      </Card>
    </Container>
  );
}
