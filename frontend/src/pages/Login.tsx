import Input from "@/components/ui/Input";
import { NavLink, useNavigate } from "react-router-dom";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormSchema, type LoginFormType } from "@/types/LoginForm";
import { Login as authLogin } from "@/api/auth";

export default function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormType>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<LoginFormType> = async (data) => {
    const loginData = new URLSearchParams();
    loginData.append("username", data.username);
    loginData.append("password", data.password);

    try {
      const tokenRes = await authLogin(loginData);

      const b64 = tokenRes.access_token
        .split(".")[1]
        .replace(/-/g, "+")
        .replace(/_/g, "/");
      const { id } = JSON.parse(atob(b64));

      localStorage.setItem("token", tokenRes.access_token);
      localStorage.setItem("user", data.username);
      localStorage.setItem("userId", id);

      navigate("/");
    } catch (error) {
      console.log("Login Failed: ", error);
      setError("root", {
        type: "manual",
        message: "Invalid username or password!",
      });
    }
  };

  return (
    <>
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img
            alt="Your Company"
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
            className="mx-auto h-10 w-auto"
          />
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">
            Log in to Twitter Copy
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <Input
              {...register("username")}
              label="Username"
              type="text"
              required={true}
              error={errors.username?.message}
            />
            <Input
              {...register("password")}
              label="Password"
              type="password"
              error={errors.password?.message}
            />
            {errors.root && (
              <p className="text-xs text-red-600">{errors.root.message}</p>
            )}
            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                {isSubmitting ? "Submitting..." : "Log In"}
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-400">
            Not a member?{" "}
            <NavLink
              to="/signin"
              className="font-semibold text-indigo-400 hover:text-indigo-300"
            >
              Create an account
            </NavLink>
          </p>
        </div>
      </div>
    </>
  );
}
