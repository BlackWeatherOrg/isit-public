import "@/shared/styles/globals.css";
import { MobileTabBar } from "@/widgets/Sidebar/MobileTabBar";
import { AppShell } from "@/widgets/AppShell/AppShell";
import { Providers } from "@/shared/providers/Providers";
import { RouterProvider } from "@/shared/providers/RouterProvider";

export const metadata = {
	title: "BlackWeather",
	description: "Система управления производственными процессами",
	icons: {
		icon: [
			{ url: "/favicon.ico" },
			{ url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
			{ url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
			{ url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
			{ url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
		],
		apple: [{ url: "/apple-touch-icon.png" }],
		shortcut: ["/favicon.ico"],
		appleTouchIcon: "/apple-touch-icon.png",
	},
	appleWebApp: {
		capable: true,
		statusBarStyle: "default",
		title: "BlackWeather",
	},
	viewport: {
		width: "device-width",
		initialScale: 1,
		maximumScale: 1,
	},
};

export default function RootLayout({ children }) {
	return (
		<html lang='ru'>
			<head>
				<link
					rel='preconnect'
					href='https://fonts.googleapis.com'
				/>
				<link
					rel='preconnect'
					href='https://fonts.gstatic.com'
					crossOrigin='anonymous'
				/>
			</head>
			<body className='min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900'>
				<Providers>
					<RouterProvider>
						<div className='flex flex-col min-h-screen'>
							<div className='flex-1 flex flex-col pb-16 md:pb-0'>
								<AppShell>
									<div className='flex-1 w-full overflow-x-hidden'>{children}</div>
								</AppShell>
							</div>
							<div className='fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-slate-200'>
								<MobileTabBar />
							</div>
						</div>
					</RouterProvider>
				</Providers>
			</body>
		</html>
	);
}
