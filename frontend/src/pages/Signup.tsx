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
          <img
            alt="Your Company"
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
            className="mx-auto h-10 w-auto"
          />
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">
            Get started on Twitter Copy
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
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
              <button
                type="submit"
                disabled={signup.isPending}
                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                {signup.isPending ? "Creating account..." : "Sign Up"}
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-400">
            I already have an account.{" "}
            <NavLink
              to="/login"
              className="font-semibold text-indigo-400 hover:text-indigo-300"
            >
              Back to Login
            </NavLink>
          </p>
        </div>
      </div>
    </>
  );
}
