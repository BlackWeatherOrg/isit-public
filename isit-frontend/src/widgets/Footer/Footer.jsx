import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import Link from "next/link";

export function Footer() {
    return (
        <footer className='border-t border-slate-200/70 bg-white'>
            <div className='mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 sm:flex-row sm:px-6 lg:px-8'>
                <div className='flex flex-col sm:flex-row items-center gap-4'>
                    <div className='inline-flex items-center gap-2 text-slate-600'>
                        <span className='inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white'>
                            <PrecisionManufacturingIcon fontSize='small' />
                        </span>
                        <span className='text-sm'>BlackWeather © {new Date().getFullYear()}</span>
                    </div>
                    <Link
                        href='/privacy'
                        className='text-xs text-slate-500 hover:text-slate-700 transition-colors duration-200'>
                        Политика конфиденциальности
                    </Link>
                </div>
                <p className='text-center text-xs text-slate-500'>
                    Повышаем эффективность: диспетчеризация • планирование •
                    <Link
                        href='/snake'
                        className='text-blue-500 hover:text-blue-700 underline mx-1'>
                        логистика
                    </Link>
                    • снабжение.
                </p>
            </div>
        </footer>
    );
}
