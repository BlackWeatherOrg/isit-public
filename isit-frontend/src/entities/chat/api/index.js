import { API } from "@/shared/api/base";

export const MessageChat = async (prompt, systemPrompt, model = "yandexgpt-lite") => {
	try {
		const { data } = await API.post("llm/generate", {
			prompt: prompt,
			system: systemPrompt,
			model: model,
		});
		return data;
	} catch (error) {
		const apiError = new Error(error.response?.data?.message || error.response?.data?.detail || `Ошибка Чата`);
		apiError.response = error.response;
		throw apiError;
	}
};
