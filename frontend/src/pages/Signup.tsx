import Logo from "@/components/ui/Logo";
import { APP_NAME } from "@/lib/config";
import Button from "@/components/ui/Button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { NavLink, useNavigate } from "react-router-dom";
import { registerMutation } from "@/api-client/@tanstack/react-query.gen";
import Input from "@/components/ui/Input";
import { SignUpFormSchema, type SignUpFormType } from "@/features/auth/schemas";
import { getErrorMessage } from "@/lib/api";

export default function Signup() {
  const navigate = useNavigate();
  const signup = useMutation({
    ...registerMutation(),
    onSuccess: () => navigate("/login"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormType>({
    resolver: zodResolver(SignUpFormSchema),
    defaultValues: { name: "", email: "", username: "", password: "" },
  });

  return (
    <>
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <div className="flex justify-center">
            <Logo />
          </div>
          <h1 className="mt-8 text-center text-2xl/9 font-bold tracking-tight text-white">
            Join {APP_NAME}
          </h1>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-zinc-900/60 p-6 backdrop-blur sm:mx-auto sm:w-full sm:max-w-sm">
          <form
            className="space-y-6"
            onSubmit={handleSubmit((values) => signup.mutate({ body: values }))}
          >
            <Input
              {...register("name")}
              label="Full Name"
              type="text"
              required={true}
              error={errors.name?.message}
            />
            <Input
              {...register("username")}
              label="Username"
              type="text"
              autoComplete="username"
              required={true}
              error={errors.username?.message}
            />
            <Input
              {...register("email")}
              label="Email address"
              type="email"
              required={true}
              error={errors.email?.message}
            />
            <Input
              {...register("password")}
              label="Password"
              type="password"
              autoComplete="new-password"
              error={errors.password?.message}
            />
            {signup.isError && (
              <p role="alert" className="text-xs text-red-500">
                {getErrorMessage(signup.error)}
              </p>
            )}
            <div>
              <Button type="submit" disabled={signup.isPending} className="w-full">
                {signup.isPending ? "Creating account..." : "Sign Up"}
              </Button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm/6 text-zinc-400">
            I already have an account.{" "}
            <NavLink
              to="/login"
              className="font-semibold text-brand-400 hover:text-brand-300"
            >
              Back to Login
            </NavLink>
          </p>
        </div>
      </div>
    </>
  );
}
