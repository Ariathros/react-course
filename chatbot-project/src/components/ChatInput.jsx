import { useState } from 'react'
import { Chatbot } from 'supersimpledev'

import './ChatInput.css'

export function ChatInput({chatMessages, setChatMessages}){
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function saveInputText(event){
    setInputText(event.target.value);
  }

  async function sendMessage(){
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      }
    ]

    const loadingChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      },
      {
        message: "Loading...",
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]

    if(inputText != ''){
      setChatMessages(loadingChatMessages);
      setInputText('');
      setIsLoading(true);

      const response = await Chatbot.getResponseAsync(inputText);
      setChatMessages([
        ...newChatMessages,
        {
          message: response,
          sender: 'robot',
          id: crypto.randomUUID()
        }
      ]);
      setIsLoading(false);
    }
  }

  function CheckKey(event){
    // Checks if Enter or Escape key is pressed
    if (event.key == 'Enter'){
      sendMessage();
    }
    if (event.key == 'Escape'){
      setInputText('');
    }
  }

  return (
    <div className="chat-input-container">
      <input className="chat-input"
        placeholder="Send a message to Chatbot" 
        size="30"
        onChange={saveInputText}
        value={inputText}
        onKeyDown={CheckKey}
        disabled={isLoading}
      />
      <button className="send-button"
        onClick = {sendMessage}
      >Send</button>
    </div>
  );
}