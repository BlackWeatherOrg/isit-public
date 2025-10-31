"use client";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import { Section } from "@/shared/ui/home/Section";
import { Badge } from "@/shared/ui/home/Badge";
import { SectionHeader } from "@/shared/ui/home/SectionHeader";
import { FeatureCard } from "@/shared/ui/home/FeatureCard";
import { TeamMemberCard } from "@/shared/ui/home/TeamMemberCard";
import ProtectedRoute from "@/shared/providers/ProtectedRoute";

import { useState, useEffect } from "react";
import { getCurrentUser } from "@/entities/users/api/index";

export default function Home() {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);
	const fetchUser = async () => {
		try {
			setIsLoading(true);
			setError(null);
			await getCurrentUser();
		} catch (err) {
			setError(err.message);
			console.error("Error fetching user:", err);
		} finally {
			setIsLoading(false);
		}
	};
	useEffect(() => {
		fetchUser();
	}, []);

	return (
		<ProtectedRoute>
			<div className='min-h-screen bg-gradient-to-b from-slate-50 to-white'>
				<div className='border-b border-slate-100 bg-white/70 backdrop-blur'>
					<Section className='py-12 sm:py-16'>
						<div className='grid items-center gap-8 lg:grid-cols-2'>
							<div>
								<div className='mb-4 inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm ring-1 ring-black/5'>
									<span className='h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500' />
									BlackWeather • Управление производством
								</div>
								<h1 className='text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl'>
									Система управления производственными процессами
								</h1>
								<p className='mt-4 text-slate-600'>
									Диспетчеризация, планирование, контроль загрузки оборудования, логистика и снабжение — единая
									платформа для роста эффективности.
								</p>
								<div className='mt-6 flex flex-wrap gap-2'>
									<Badge>Рост производительности</Badge>
									<Badge>Сокращение издержек</Badge>
								</div>
							</div>

							<div className='rounded-3xl bg-white p-6 shadow-xl ring-1 ring-black/5'>
								<div className='grid grid-cols-2 gap-4'>
									<div className='rounded-2xl bg-slate-50 p-4'>
										<div className='text-xs text-slate-500'>Производительность труда</div>
										<div className='mt-1 text-2xl font-bold text-slate-900'>+13%</div>
										<div className='mt-2 h-2 w-full rounded-full bg-slate-200'>
											<div className='h-2 w-2/3 rounded-full bg-emerald-500' />
										</div>
									</div>
									<div className='rounded-2xl bg-slate-50 p-4'>
										<div className='text-xs text-slate-500'>Операционные затраты</div>
										<div className='mt-1 text-2xl font-bold text-slate-900'>−13%</div>
										<div className='mt-2 h-2 w-full rounded-full bg-slate-200'>
											<div className='h-2 w-1/3 rounded-full bg-emerald-500' />
										</div>
									</div>
									<div className='rounded-2xl bg-slate-50 p-4'>
										<div className='text-xs text-slate-500'>Время выполнения ключевых процессов </div>
										<div className='mt-1 text-2xl font-bold text-slate-900'>-20%</div>
										<div className='mt-2 h-2 w-full rounded-full bg-slate-200'>
											<div className='h-2 w-1/2 rounded-full bg-emerald-500' />
										</div>
									</div>
									<div className='rounded-2xl bg-slate-50 p-4'>
										<div className='text-xs text-slate-500'>Доля брака и ошибок</div>
										<div className='mt-1 text-2xl font-bold text-slate-900'>−7%</div>
										<div className='mt-2 h-2 w-full rounded-full bg-slate-200'>
											<div className='h-2 w-2/5 rounded-full bg-emerald-500' />
										</div>
									</div>
								</div>
							</div>
						</div>
					</Section>
				</div>

				<Section className='py-14 sm:py-16'>
					<SectionHeader
						eyebrow='О системе'
						title='BlackWeather — всё ключевое в одном месте'
						subtitle='Мы покрываем полный цикл: от планирования до логистики и снабжения. Ниже — основные модули.'
					/>
					<div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
						<FeatureCard
							icon={PrecisionManufacturingIcon}
							title='Диспетчеризация'
							desc='Управление заданиями на смену, маршрутные карты, быстрые переназначения между линиями.'
						/>
						<FeatureCard
							icon={TimelineOutlinedIcon}
							title='Планирование'
							desc='Календарно-сетевое планирование, учёт смен, сменяемости и ограничений на мощностях.'
						/>
						<FeatureCard
							icon={SpeedOutlinedIcon}
							title='Персональный ассисент'
							desc='Персональный ассисент помогающий сотрудникам в выполнении рутинных задач.'
						/>
					</div>
				</Section>

				<div className='bg-gradient-to-b from-white to-slate-50'>
					<Section className='py-14 sm:py-16'>
						<SectionHeader
							eyebrow='Команда'
							title='Кто делает продукт'
							subtitle='Небольшая кросс-функциональная команда: производство, аналитика и разработка.'
						/>
						<div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
							<TeamMemberCard
								name='Даниил Наумов'
								role='Лидер команды'
								bio='Backend-разработка на FastAPI, архитектура сервисов и интеграции.'
							/>
							<TeamMemberCard
								name='Илья Поверинов'
								role='Frontend разработчик'
								bio='Next.js + Redux: UI, состояние и производительность интерфейса.'
							/>
							<TeamMemberCard
								name='Ксения Осипова'
								role='Бизнес-аналитик'
								bio='Сбор требований, постановка задач, описание процессов и метрик.'
							/>
							<TeamMemberCard
								name='Никита Алавкин'
								role='Project-менеджер'
								bio='Планирование релизов, сроки, коммуникации и приоритизация.'
							/>
						</div>
					</Section>
				</div>
			</div>
		</ProtectedRoute>
	);
}
