package com.rina;

import org.telegram.telegrambots.bots.TelegramLongPollingBot;
import org.telegram.telegrambots.meta.api.objects.Update;
import org.telegram.telegrambots.meta.api.methods.send.SendMessage;
import org.telegram.telegrambots.meta.exceptions.TelegramApiException;

public class MyTelegramBot extends TelegramLongPollingBot {

    @Override
    public String getBotUsername() {
        return "rina19bot";
    }

    @Override
    public String getBotToken() {
        return System.getenv("9022438883:AAHP0ST95F5387q8F8_mp5DZYw-xwE0reGs");
    }

    @Override
    public void onUpdateReceived(Update update) {

        if (update.hasMessage() && update.getMessage().hasText()) {

            String message = update.getMessage().getText();
            String chatId = update.getMessage().getChatId().toString();

            if (message.equals("/start")) {

                SendMessage response = new SendMessage();
                response.setChatId(chatId);
                response.setText("Hello! Welcome to Rina19 Bot!");

                try {
                    execute(response);
                } catch (TelegramApiException e) {
                    e.printStackTrace();
                }
            }
        }
    }
}