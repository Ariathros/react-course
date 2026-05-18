import RobotImageProfile from '../assets/robot.png'
import UserImageProfile from '../assets/user.png'

import './ChatMessage.css'

export function ChatMessage(props){
  const {message, sender} = props;

  return(
    <div className={
      sender=="user"
        ?"chat-message-user"
        :"chat-message-robot"
    }>
      {sender === 'robot' && (
        <img src={RobotImageProfile} className="chat-message-image" />
      )}
      <div className = "chat-message-text">
        {message} 
      </div>
      {sender === 'user' && (
        <img src={UserImageProfile} className="chat-message-image" />
      )}
    </div>
  );
}