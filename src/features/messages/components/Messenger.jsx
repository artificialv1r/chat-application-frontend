import React,{useEffect, useState} from "react";
import {generateSerbianNickname, setupConnection} from "../services/messagesService";
import "../messages.scss"

export default function Messenger() {
    const [connection, setConnection] = useState(null);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [username, setUsername] = useState("");

    useEffect(() => {
        const newConnection = setupConnection();
        setConnection(newConnection);
        setUsername(generateSerbianNickname());
    }, []);

    useEffect(() =>{
        if (connection){
            connection.start()
                .then(() =>{
                    console.log("Connection started");
                    connection.on("SendMessage", (message)=>{
                        console.log("Received:", message);
                        setMessages(prev => [...prev, message]);
                    });
                })
                .catch(error => console.log(error));
        }
    }, [connection]);

    const sendMessage = async () => {
        if (connection && input) {
            try{
                await connection.invoke("SendMessage", {
                    username: username,
                    text: input
                });
                setInput("");
            } catch (error) {
                console.log(error);
            }
        }
    };

    return (
        <div className="page-layout">
            <div className="page-header">
                <div className="sidebar-user">
                    <div className="sidebar-avatar">
                        {username?.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                        <p className="sidebar-username">{username}</p>
                    </div>
                </div>
            </div>

            <div className="page-content">
                {messages.map((msg, index) => (
                    <div className="message-container" key={index}>
                        <div className="sidebar-avatar">
                            {msg.username?.slice(0, 2).toUpperCase()}
                        </div>
                        <p>{msg.text}</p>
                    </div>
                ))}
            </div>

            <div className="page-footer">
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type message..."
                onKeyDown={(e) => (e.keyCode === 13 ? sendMessage(): null)}
            />

            <button id="send-button" onClick={sendMessage}>
                Send
            </button>
            </div>
        </div>
    )
}