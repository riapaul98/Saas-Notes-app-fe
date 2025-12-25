import { useContext, useState } from "react";
import { CssVarsProvider } from "@mui/joy/styles";
import Sheet from "@mui/joy/Sheet";
import Typography from "@mui/joy/Typography";
import FormControl from "@mui/joy/FormControl";
import FormLabel from "@mui/joy/FormLabel";
import Input from "@mui/joy/Input";
import Button from "@mui/joy/Button";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";
import axiosInstance from "../api/axiosInstance";

export default function Login(props) {
  const context = useContext(AuthContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginButtonDisabled, setLoginButtonDisabled] = useState(false);
  function handleEmail(e) {
    setEmail(e.target.value);
  }
  function handlePassword(e) {
    setPassword(e.target.value);
  }
  async function onLoginClick() {
    setLoginButtonDisabled(true);
    const payload = { email: email, password: password };
    if (!email || !password) {
      setLoginButtonDisabled(false);
      console.log("Email and Password are required");
      return;
    }
    try {
      const response = await axiosInstance.post("/api/auth/signin", payload);
      console.log("Login successful:", response.data);
      setEmail("");
      setPassword("");
      setLoginButtonDisabled(false);
      context.setUser(response.data);
      localStorage.setItem("userDetails", JSON.stringify(response.data));
      navigate("/dashboard");
    } catch (err) {
      setLoginButtonDisabled(false);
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
              <b>Welcome back!</b>
            </Typography>
          </div>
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
              disabled={loginButtonDisabled}
              onClick={onLoginClick}
              className="w-1/3"
            >
              Log in
            </Button>
          </div>
          <Typography
            endDecorator={<Link to="/signup">Sign up</Link>}
            sx={{
              fontSize: "sm",
              alignSelf: "center",
              display: "flex",
              justifyContent: "center",
            }}
          >
            Don&apos;t have an account?
          </Typography>
        </Sheet>
      </CssVarsProvider>
    </main>
  );
}
