"use client";
import SendIcon from "@mui/icons-material/Send";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { InputField } from "@/shared/ui/auth/InputField";
import ProtectedRoute from "@/shared/providers/ProtectedRoute";
import { useChat } from "@/features/chat/model/useChat";

export default function ChatPage() {
	const { messages, inputValue, setInputValue, isLoading, messagesEndRef, handleSendMessage, formatTime } = useChat();

	return (
		<ProtectedRoute>
			<div className='min-h-[calc(100vh-120px)] md:min-h-[calc(100vh-220px)] bg-slate-50/30 pb-16 md:pb-0'>
				<div className='mx-auto max-w-4xl px-3 py-4 md:p-6'>
					<div className='mb-4 md:mb-6'>
						<h1 className='text-xl md:text-2xl font-bold tracking-tight text-slate-900'>Чат с ассистентом</h1>
						<p className='mt-1 text-xs md:text-sm text-slate-600'>
							Задавайте вопросы о системе BlackWeather и производственных процессах
						</p>
					</div>

					<div className='bg-white rounded-xl md:rounded-2xl shadow-lg md:shadow-xl ring-1 ring-black/5 overflow-hidden'>
						<div className='h-[calc(100vh-280px)] md:h-[500px] overflow-y-auto p-3 md:p-4 space-y-3 md:space-y-4'>
							{messages.map((message) => (
								<div
									key={message.id}
									className={`flex gap-2 md:gap-3 ${message.isUser ? "flex-row-reverse" : "flex-row"}`}>
									<div
										className={`flex-shrink-0 w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center ${
											message.isUser ? "bg-slate-900 text-white" : "bg-emerald-100 text-emerald-600"
										}`}>
										{message.isUser ? (
											<PersonOutlineIcon
												fontSize='small'
												className='!w-4 !h-4 md:!w-5 md:!h-5'
											/>
										) : (
											<PrecisionManufacturingIcon
												fontSize='small'
												className='!w-4 !h-4 md:!w-5 md:!h-5'
											/>
										)}
									</div>

									<div
										className={`max-w-[75%] md:max-w-[70%] space-y-1 ${message.isUser ? "text-right" : "text-left"}`}>
										<div
											className={`inline-block px-3 py-2 md:px-4 md:py-3 rounded-xl md:rounded-2xl ${
												message.isUser
													? "bg-slate-900 text-white rounded-br-none md:rounded-br-none"
													: "bg-slate-100 text-slate-900 rounded-bl-none md:rounded-bl-none"
											}`}>
											<p className='text-xs md:text-sm leading-relaxed whitespace-pre-wrap'>{message.text}</p>
										</div>
										<div className='text-[10px] md:text-xs text-slate-500'>{formatTime(message.timestamp)}</div>
									</div>
								</div>
							))}

							{isLoading && (
								<div className='flex gap-2 md:gap-3'>
									<div className='flex-shrink-0 w-6 h-6 md:w-8 md:h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center'>
										<PrecisionManufacturingIcon
											fontSize='small'
											className='!w-4 !h-4 md:!w-5 md:!h-5'
										/>
									</div>
									<div className='max-w-[75%] md:max-w-[70%] space-y-1'>
										<div className='inline-block px-3 py-2 md:px-4 md:py-3 rounded-xl md:rounded-2xl bg-slate-100 text-slate-900 rounded-bl-none md:rounded-bl-none'>
											<div className='flex space-x-1'>
												<div className='w-1.5 h-1.5 md:w-2 md:h-2 bg-slate-400 rounded-full animate-bounce'></div>
												<div
													className='w-1.5 h-1.5 md:w-2 md:h-2 bg-slate-400 rounded-full animate-bounce'
													style={{ animationDelay: "0.1s" }}></div>
												<div
													className='w-1.5 h-1.5 md:w-2 md:h-2 bg-slate-400 rounded-full animate-bounce'
													style={{ animationDelay: "0.2s" }}></div>
											</div>
										</div>
									</div>
								</div>
							)}

							<div ref={messagesEndRef} />
						</div>

						<div className='border-t border-slate-200/70 p-3 md:p-4'>
							<form
								onSubmit={handleSendMessage}
								className='flex gap-2 md:gap-3'>
								<div className='flex-1'>
									<InputField
										value={inputValue}
										onChange={(e) => setInputValue(e.target.value)}
										placeholder='Введите ваш вопрос...'
										disabled={isLoading}
										className='mb-0 text-sm md:text-base'
									/>
								</div>
								<div className='w-10 md:w-12'>
									<MyButton
										type='submit'
										size='md'
										disabled={!inputValue.trim() || isLoading}
										className='h-10 w-10 md:h-12 md:w-12 !p-0'>
										<SendIcon
											fontSize='small'
											className='!w-4 !h-4 md:!w-5 md:!h-5'
										/>
									</MyButton>
								</div>
							</form>

							<div className='mt-2 md:mt-3 text-center'>
								<p className='text-[10px] md:text-xs text-slate-500'>
									Ассистент может помочь с вопросами о системе, производственных процессах и аналитике
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</ProtectedRoute>
	);
}
