"use client";

import { useState } from "react";
import {
  Container,
  Card,
  Typography,
  TextField,
  Button,
  Link,
  Box,
} from "@mui/material";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validateEmail = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  };

  const handleLogin = () => {
    let valid = true;

    setEmailError("");
    setPasswordError("");

    if (!email) {
      setEmailError("Email cannot be empty");
      valid = false;
    } else if (!validateEmail(email)) {
      setEmailError("Enter a valid email address");
      valid = false;
    }

    if (!password) {
      setPasswordError("Password cannot be empty");
      valid = false;
    }

    if (valid) {
      alert("Login validation passed (UI only)");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Card sx={{ p: 4 }}>
        <Typography variant="h5" align="center" gutterBottom>
          Login
        </Typography>

        <TextField
          fullWidth
          label="Email"
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={Boolean(emailError)}
          helperText={emailError}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={Boolean(passwordError)}
          helperText={passwordError}
        />

        <Box sx={{ mt: 3 }}>
          <Button fullWidth variant="contained" onClick={handleLogin}>
            Login
          </Button>
        </Box>

        {/* Forgot password */}
        <Box sx={{ mt: 2, textAlign: "center" }}>
          <Link href="#" underline="hover">
            Forgot password?
          </Link>
        </Box>

        {/* Signup link */}
        <Box sx={{ mt: 1, textAlign: "center" }}>
          <Link href="/signup" underline="hover">
            Don’t have an account? Sign up
          </Link>
        </Box>
      </Card>
    </Container>
  );
}
