import { useState } from "react";
import { CssVarsProvider } from "@mui/joy/styles";
import Sheet from "@mui/joy/Sheet";
import Typography from "@mui/joy/Typography";
import FormControl from "@mui/joy/FormControl";
import FormLabel from "@mui/joy/FormLabel";
import Input from "@mui/joy/Input";
import Button from "@mui/joy/Button";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

export default function Signup(props) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signupButtonDisabled, setSignupButtonDisabled] = useState(false);
  function handleName(e) {
    setName(e.target.value);
  }
  function handleEmail(e) {
    setEmail(e.target.value);
  }
  function handlePassword(e) {
    setPassword(e.target.value);
  }
  async function onSignUpClick() {
    setSignupButtonDisabled(true);
    const payload = { name: name, email: email, password: password };
    if (!name || !email || !password) {
      setSignupButtonDisabled(false);
      console.log("All fields are required!");
      return;
    }
    try {
      const response = await axiosInstance.post("/api/auth/signup", payload);
      console.log("Account created successfully:", response.data);
      setName("");
      setEmail("");
      setPassword("");
      setSignupButtonDisabled(false);
      navigate("/");
    } catch (err) {
      setSignupButtonDisabled(false);
      console.log("Login error:", err.message);
    }
  }
  return (
    <main>
      <CssVarsProvider {...props}>
        <Sheet
          sx={{
            width: "50vw",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            gap: 2,
            p: 3,
            borderRadius: "sm",
            boxShadow: "md",
          }}
          variant="outlined"
        >
          <div>
            <Typography
              sx={{ display: "flex", justifyContent: "center" }}
              level="h4"
              component="h1"
            >
              <b>Welcome!</b>
            </Typography>
          </div>
          <FormControl>
            <div className="grid grid-cols-[1fr_6fr] mt-5">
              <FormLabel>Username</FormLabel>
              <Input
                // html input attribute
                name="name"
                type="name"
                value={name}
                placeholder="username"
                className="w-full"
                onChange={handleName}
              />
            </div>
          </FormControl>
          <FormControl>
            <div className="grid grid-cols-[1fr_6fr] mt-5">
              <FormLabel>Email</FormLabel>
              <Input
                // html input attribute
                name="email"
                type="email"
                value={email}
                placeholder="user123@email.com"
                className="w-full"
                onChange={handleEmail}
              />
            </div>
          </FormControl>
          <FormControl>
            <div className="grid grid-cols-[1fr_6fr] my-3">
              <FormLabel>Password</FormLabel>
              <Input
                // html input attribute
                name="password"
                type="password"
                value={password}
                placeholder="Password"
                className="w-full"
                onChange={handlePassword}
              />
            </div>
          </FormControl>
          <div className="mt-3 flex justify-center">
            <Button
              type="button"
              disabled={signupButtonDisabled}
              onClick={onSignUpClick}
              className="w-1/3"
            >
              Sign up
            </Button>
          </div>
          <Typography
            endDecorator={<Link to="/">Log in</Link>}
            sx={{
              fontSize: "sm",
              alignSelf: "center",
              display: "flex",
              justifyContent: "center",
            }}
          >
            Already have an account?
          </Typography>
        </Sheet>
      </CssVarsProvider>
    </main>
  );
}
