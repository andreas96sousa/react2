function ChatMessage() {
  return (
    <div id="message-box">
      <input
        type="text"
        name="message"
        placeholder="Digite sua mensagem"
        id="message"
      />
      <button onClick={getMessage}>Send</button>
    </div>
  );
}

function getMessage() {
  const message = document.querySelector("input").value;
  document.querySelector("input").value = "";
  return message;
}

function ChatBox(props) {
  const { message, sender } = props;

  return (
    <div className={`messages-${sender}`}>
      <div className={sender}>
        {sender === "robot" && (
          <img src="./assets/bot.svg" alt="user-img" width="40px" />
        )}
        {message}
        {sender === "user" && (
          <img src="./assets/user.svg" alt="user-img" width="40px" />
        )}
      </div>
    </div>
  );
}
const usericon = "./assets/user.svg";

const App = (
  <>
    <ChatMessage />
    <ChatBox message={getMessage} sender="user" />
    <ChatBox message="Oi User" sender="robot" />
    <ChatBox message="que dia é hj?" sender="user" />
    <ChatBox message="Tenho cara de calendário?" sender="robot" />
  </>
);

const container = document.querySelector("#container");
const root = ReactDOM.createRoot(container);
root.render(App);
