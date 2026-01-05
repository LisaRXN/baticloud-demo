"use client";

import { loginFn } from "@/core/infrastructure/gateways/auth.gateway";
import { LoginFormValues, LoginSchema } from "@/schemas/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";



export default function Login() {
  const router = useRouter();

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(LoginSchema),
    mode: "onSubmit",
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      await loginFn(data.email, data.password);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-full grid lg:grid-cols-2 bg-white text-black">
      {/* Left */}
      <div className="relative h-screen lg:h-full flex items-center justify-center">
        <span
          className="absolute top-5 left-5 md:text-xl lg:text-2xl bg-gradient-to-r from-baticloud1 to-baticloud3 bg-clip-text text-transparent font-extrabold font-jakarta"
          style={{
            backgroundSize: "100% 100%",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          Baticloud
        </span>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5  w-full lg:w-2/3 max-w-screen px-5 m-auto">
          <h1 className="text-[30px] font-semibold leading-tight tracking-tight lg:mb-5">
            Votre espace personnel
          </h1>
          <p className="">Connectez vous à votre compte</p>
          <div className="flex flex-col gap-2 w-full">
            <label htmlFor="email" className="block font-medium">
              E-mail*
            </label>
            <input
              {...register("email")} 
              type="email"
              name="email"
              id="email"
              className=" p-2.5 border border-mygrey placeholder:text-mygrey rounded-lg w-full"
              placeholder="nom@mail.com"
              value="test@test.com"
              required
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1 w-full">
            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="block font-medium">
                Mot de passe*
              </label>
              <div className="relative flex items-center">
                <input
                  {...register("password")} 
                  type={`${isPasswordVisible ? "text" : "password"}`}
                  name="password"
                  id="password"
                  placeholder="••••••••"
                  value="test1234"
                  className="border-mygrey placeholder:text-mygrey  p-2.5 border rounded-lg w-full  pr-10"
                  required
                />
                <i
                  onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                  className={`absolute right-3 text-gray-500 fa-solid cursor-pointer ${
                    isPasswordVisible ? "fa-eye-slash" : "fa-eye"
                  }`}
                ></i>
              </div>
              {errors.password && <span className="text-red-500 text-sm">{errors.password.message}</span>}

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <input
                    id="remember"
                    aria-describedby="remember"
                    type="checkbox"
                    className="w-4 h-4 border border-gray-300 rounded accent-mypurple"
                  />
                  <label htmlFor="remember" className="text-mygrey text-xs">
                    Se souvenir de moi
                  </label>
                </div>
                <div className="underline text-xs text-mygrey">
                  Mot de passe oublié
                </div>
              </div>
            </div>
          </div>
          <button
            disabled={loading}
            type="submit"
            className="w-full bg-linear-to-r from-[#7D43FB] to-[#A67BFC] text-white font-semibold p-2.5 rounded-lg hover:bg-linear-to-r hover:from-[#6720f4] hover:to-[#8d5df4] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            Se connecter
          </button>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <div className="flex items-center gap-4">
            <hr className="border-none h-[1px] bg-zinc-300 w-full" />
            <span className="text-sm text-zinc-500">ou</span>
            <hr className="border-none h-[1px] bg-zinc-300 w-full" />
          </div>
          <div className="relative p-2.5 border border-mygrey rounded-lg w-full flex items-center justify-center gap-2">
            <Image
              src="/img/logos/google.png"
              alt="Connexion Google"
              width={20}
              height={20}
              className="object-cover"
            />
            <span className="text-mygrey font-medium text-sm">
              Connexion avec Google
            </span>
          </div>
          <p className="font-light text-sm">
            Vous n{"'"}avez pas encore de compte ?{" "}
            <a className="underline text-mypurple font-bold">S{"'"}inscrire</a>
          </p>
        </form>
      </div>
      {/* Right */}
      <div className="h-full w-full relative">
        <Image
          alt="Baticloud HomePage"
          src="/img/photos/home.jpg"
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
}
