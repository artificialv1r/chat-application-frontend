import * as signalR from "@microsoft/signalr"

export function setupConnection() {
    return new signalR.HubConnectionBuilder()
        .withUrl('http://localhost:5166/messageHub',{})
        .withAutomaticReconnect()
    .build();
}

export function generateSerbianNickname() {
    const names = [
        "Pera", "Mika", "Zika", "Laza", "Gile",
        "Bole", "Rade", "Sale", "Dule", "Mare",
        "Kole", "Brane", "Zare", "Vule", "Stefi",
        "Joca", "Cane", "Mile", "Nesa", "Tasa"
    ];

    const randomName = names[Math.floor(Math.random() * names.length)];

    return `${randomName}`;
}