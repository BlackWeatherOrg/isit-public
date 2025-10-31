import { MessageChat } from "@/entities/chat/api";
import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `Ты ассистент Система управления производственными процессами
Диспетчеризация, планирование, контроль загрузки оборудования, логистика и снабжение — единая платформа для роста эффективности.
Твоя задача помогать пользователям по системе в целом.

Вот краткая сводка, куда отправлять по вопросам:
Редактирование и информация о профиле: https://isit.blackweather.ru/profile
Управление оборудованием и его просмотр: https://isit.blackweather.ru/machines
Реализация своих задач: https://isit.blackweather.ru/todo
Управление и просмотр сотрудниками: https://isit.blackweather.ru/
Краткая сводка о системе: https://isit.blackweather.ru/dashboard
Краткая информация о том кто делал систему и зачем она: https://isit.blackweather.ru/

Отвечай полезно и по делу, помогай пользователям разбираться с системой.`;

export const useChat = () => {
	const [messages, setMessages] = useState([
		{
			id: 1,
			text: "Здравствуйте! Я ваш ассистент BlackWeather. Чем могу помочь?",
			isUser: false,
			timestamp: new Date(),
		},
	]);
	const [inputValue, setInputValue] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const messagesEndRef = useRef(null);

	const scrollToBottom = () => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	};

	useEffect(() => {
		scrollToBottom();
	}, [messages]);

	const getAIResponse = async (userMessage, model = "yandexgpt-lite") => {
		try {
			const response = await MessageChat(userMessage, SYSTEM_PROMPT, model);
			return response.result.alternatives[0].message.text;
		} catch (error) {
			console.error("Ошибка при запросе к API:", error);
			return "Извините, произошла ошибка при обработке вашего запроса. Пожалуйста, попробуйте еще раз.";
		}
	};

	const handleSendMessage = async (e) => {
		if (e) e.preventDefault();

		if (!inputValue.trim() || isLoading) return;

		const userMessage = {
			id: messages.length + 1,
			text: inputValue,
			isUser: true,
			timestamp: new Date(),
		};

		setMessages((prev) => [...prev, userMessage]);
		setInputValue("");
		setIsLoading(true);

		try {
			const aiResponse = await getAIResponse(inputValue);

			const assistantMessage = {
				id: messages.length + 2,
				text: aiResponse,
				isUser: false,
				timestamp: new Date(),
			};

			setMessages((prev) => [...prev, assistantMessage]);
		} catch (error) {
			console.error("Ошибка:", error);
			const errorMessage = {
				id: messages.length + 2,
				text: "Извините, произошла ошибка. Пожалуйста, попробуйте еще раз.",
				isUser: false,
				timestamp: new Date(),
			};
			setMessages((prev) => [...prev, errorMessage]);
		} finally {
			setIsLoading(false);
		}
	};

	const formatTime = (date) => {
		return date.toLocaleTimeString("ru-RU", {
			hour: "2-digit",
			minute: "2-digit",
		});
	};

	return {
		messages,
		inputValue,
		setInputValue,
		isLoading,
		messagesEndRef,
		handleSendMessage,
		formatTime,
	};
};
