import React, { useState } from "react";

const Login = () => {
  const [state, setState] = useState("Sign Up");
  const [email, setEmail] = useState(" ");
  const [password, setPassword] = useState(" ");
  const [name, setName] = useState(" ");

  const onSubmithandler = async (e) => {
    e.pereventDeafult();
  };

  return (
    <form className="min-h-[80vh] flex items-center" action="">
      <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-85 border rounded-xl text-sm text-zinc-600 shadow-lg">
        <p className="text-2xl font-semibold ">
          {state === "Sign Up" ? "Create Account" : "Login"}
        </p>
        <p>
          Please {state === "Sign Up" ? "Sign Up" : "Login"}to book appointment
        </p>
        {state === "Sign Up" && (
          <div className="w-full">
            <p>Full Name</p>
            <input
              className="border border-zinc-300 w-full p-2 mt-1"
              onChange={(e) => setName(e.target.value)}
              type="text"
              value={name}
            />
          </div>
        )}

        <div className="w-full">
          <p>Email</p>
          <input
            className="border border-zinc-300 w-full p-2 mt-1"
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            value={email}
          />
        </div>
        <div className="w-full">
          <p>Full Name</p>
          <input
            className="border border-zinc-300 w-full p-2 mt-1"
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            value={password}
          />
        </div>
        <button className="bg-primary text-white  w-full py-2 rounded-md text-base">
          {" "}
          {state === "Sign Up" ? "Create Account" : "Login"}
        </button>

        {state === "Sign Up" ? (
          <p className="">
            Already have an account?{" "}
            <span
              onClick={() => setState("Login ")}
              className="text-primary cursor-pointer underline"
            >
              Login here
            </span>{" "}
          </p>
        ) : (
          <p>
            Create an new account?{" "}
            <span className="text-primary cursor-pointer underline" onClick={() => setState("Sign Up ")}>click here</span>{" "}
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
