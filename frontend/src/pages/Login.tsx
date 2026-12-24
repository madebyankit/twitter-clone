import Logo from "@/components/ui/Logo";
import { APP_NAME } from "@/lib/config";
import Button from "@/components/ui/Button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { loginMutation } from "@/api-client/@tanstack/react-query.gen";
import Input from "@/components/ui/Input";
import { LoginFormSchema, type LoginFormType } from "@/features/auth/schemas";
import { getErrorMessage } from "@/lib/api";
import { saveToken } from "@/lib/auth";
import { queryClient } from "@/lib/query-client";

export default function Login() {
  const navigate = useNavigate();
  // ProtectedRoute sends people here with the page they wanted; go back there after login.
  const from = (useLocation().state as { from?: { pathname: string } } | null)?.from?.pathname ?? "/";
  const login = useMutation({
    ...loginMutation(),
    onSuccess: (token) => {
      queryClient.clear(); // never show a previous user's cached data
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
          <div className="flex justify-center">
            <Logo />
          </div>
          <h1 className="mt-8 text-center text-2xl/9 font-bold tracking-tight text-white">
            Log in to {APP_NAME}
          </h1>
          <p className="mt-2 text-center text-sm text-zinc-400">See what people are talking about.</p>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-zinc-900/60 p-6 backdrop-blur sm:mx-auto sm:w-full sm:max-w-sm">
          <form
            className="space-y-6"
            onSubmit={handleSubmit((values) => login.mutate({ body: values }))}
          >
            <Input
              {...register("username")}
              label="Username"
              type="text"
              autoComplete="username"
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
              <Button type="submit" disabled={login.isPending} className="w-full">
                {login.isPending ? "Logging in..." : "Log In"}
              </Button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm/6 text-zinc-400">
            Not a member?{" "}
            <NavLink
              to="/signup"
              className="font-semibold text-brand-400 hover:text-brand-300"
            >
              Create an account
            </NavLink>
          </p>
        </div>
      </div>
    </>
  );
}
