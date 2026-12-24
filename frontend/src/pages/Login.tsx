import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { loginMutation } from "@/api-client/@tanstack/react-query.gen";
import Input from "@/components/ui/Input";
import { LoginFormSchema, type LoginFormType } from "@/features/auth/schemas";
import { getErrorMessage } from "@/lib/api";
import { saveToken } from "@/lib/auth";

export default function Login() {
  const navigate = useNavigate();
  // ProtectedRoute sends people here with the page they wanted; go back there after login.
  const from = (useLocation().state as { from?: { pathname: string } } | null)?.from?.pathname ?? "/";
  const login = useMutation({
    ...loginMutation(),
    onSuccess: (token) => {
      saveToken(token.access_token);
      navigate(from, { replace: true });
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormType>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: { username: "", password: "" },
  });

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
          <form
            className="space-y-6"
            onSubmit={handleSubmit((values) => login.mutate({ body: values }))}
          >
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
              autoComplete="current-password"
              error={errors.password?.message}
            />
            {login.isError && (
              <p role="alert" className="text-xs text-red-500">
                {getErrorMessage(login.error)}
              </p>
            )}
            <div>
              <button
                type="submit"
                disabled={login.isPending}
                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                {login.isPending ? "Logging in..." : "Log In"}
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-400">
            Not a member?{" "}
            <NavLink
              to="/signup"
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
