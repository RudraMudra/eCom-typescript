// import React, { useState } from "react";
// import { Box, Paper, Typography, TextField, Button, Alert } from "@mui/material";

// const mockUser = { username: "admin", password: "admin123" };

// const Login: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
//   const [user, setUser] = useState({ username: "", password: "" });
//   const [error, setError] = useState("");

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setUser({ ...user, [e.target.name]: e.target.value });
//     setError("");
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (
//       user.username === mockUser.username &&
//       user.password === mockUser.password
//     ) {
//       onLogin();
//     } else {
//       setError("Invalid username or password");
//     }
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         background: "linear-gradient(135deg, #232526 0%, #414345 100%)",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//       }}
//     >
//       <Paper sx={{ p: 4, borderRadius: 3, minWidth: 350 }}>
//         <Typography variant="h5" fontWeight={700} color="primary" sx={{ mb: 2 }}>
//           Admin Login
//         </Typography>
//         {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
//         <form onSubmit={handleSubmit}>
//           <TextField
//             label="Username"
//             name="username"
//             fullWidth
//             margin="normal"
//             value={user.username}
//             onChange={handleChange}
//             autoFocus
//           />
//           <TextField
//             label="Password"
//             name="password"
//             type="password"
//             fullWidth
//             margin="normal"
//             value={user.password}
//             onChange={handleChange}
//           />
//           <Button variant="contained" color="primary" type="submit" fullWidth sx={{ mt: 2 }}>
//             Login
//           </Button>
//         </form>
//       </Paper>
//     </Box>
//   );
// };

// export default Login;