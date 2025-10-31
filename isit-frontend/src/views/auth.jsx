"use client";
import { LoginForm } from "@/features/auth/ui/LoginForm";
import { RegisterForm } from "@/features/auth/ui/RegisterForm";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useAppDispatch } from "@/shared/hooks/redux";
import { setAuthData, setIsAuth } from "@/shared/store/slice/authSlice";

const tabs = [
    { key: "login", label: "Вход" },
    { key: "register", label: "Регистрация" },
];

export default function AuthPage() {
    const dispatch = useAppDispatch();
    const [active, setActive] = useState("login");
    const router = useRouter();

    useEffect(() => {
        const checkAuth = () => {
            const userSession = localStorage.getItem("token") || Cookies.get("user-session");
            if (userSession && userSession !== "undefined" && userSession !== "null") {
                dispatch(setIsAuth(true));
                dispatch(
                    setAuthData({
                        access: userSession,
                        refresh: "",
                    })
                );
                router.push("/");
            }
        };
        checkAuth();
    }, [router]);

    return (
        <div className='min-h-screen bg-gradient-to-b from-slate-50 to-white'>
            <div className='mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 lg:grid-cols-2'>
                <div className='relative hidden items-center justify-center p-10 lg:flex'>
                    <div className='mx-auto max-w-md'>
                        <div className='mb-6 inline-flex items-center gap-3 rounded-2xl bg-white/70 px-5 py-3 shadow-sm ring-1 ring-black/5 backdrop-blur'>
                            <div className='h-3 w-3 animate-pulse rounded-full bg-emerald-500' />
                            <p className='text-sm text-slate-600'>
                                BlackWeather • Производственные процессы
                            </p>
                        </div>
                        <h1 className='text-4xl font-bold tracking-tight text-slate-900'>
                            Система управления производством
                        </h1>
                        <p className='mt-4 text-slate-600'>
                            Диспетчеризация, планирование, контроль загрузки оборудования, логистика
                            и снабжение — единая платформа для роста эффективности и снижения
                            простоев.
                        </p>
                        <ul className='mt-6 space-y-2 text-sm text-slate-600'>
                            <li className='flex items-center gap-2'>
                                <span className='h-1.5 w-1.5 rounded-full bg-slate-400' />
                                Рост производительности труда
                            </li>
                            <li className='flex items-center gap-2'>
                                <span className='h-1.5 w-1.5 rounded-full bg-slate-400' />
                                Сокращение операционных издержек
                            </li>
                        </ul>
                    </div>
                </div>

                <div className='flex items-center justify-center p-6 sm:p-10'>
                    <div className='w-full max-w-md'>
                        <div className='mb-6 flex rounded-2xl bg-white p-1 shadow-sm ring-1 ring-black/5'>
                            {tabs.map(t => (
                                <button
                                    key={t.key}
                                    onClick={() => setActive(t.key)}
                                    className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium transition cursor-pointer ${
                                        active === t.key
                                            ? "bg-slate-900 text-white"
                                            : "text-slate-600 hover:text-slate-900"
                                    }`}>
                                    {t.label}
                                </button>
                            ))}
                        </div>

                        <div className='rounded-3xl bg-white p-6 shadow-xl ring-1 ring-black/5 sm:p-8'>
                            {active === "login" ? <LoginForm /> : <RegisterForm />}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
