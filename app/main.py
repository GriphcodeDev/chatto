from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from app.encryption import encrypt_message, decrypt_message


app = FastAPI()

con: list[WebSocket] = []

@app.websocket("/ws/{username}")
async def ws_endpoint(websocket: WebSocket, username: str):
    await websocket.accept()
    con.append(websocket)

    
    try:
        while True:
            message = await websocket.receive_text()

            encrypted = encrypt_message(message)
            decrypted = decrypt_message(encrypted)

            print("orgin", encrypted)
            print("decrypted", decrypted)

            data = {
                "username": username,
                "message": decrypted,
                "token": decrypted + encrypted
            }

            print(data)

            
            for client in con.copy():
                try: 
                    await client.send_json(data)
                except (WebSocketDisconnect, RuntimeError, OSError):
                    if client in con:
                        con.remove(client)       
    except WebSocketDisconnect:
        pass
    finally:
        if websocket in con:
            con.remove(websocket)




app.mount("/", StaticFiles(directory="static", html=True), name="static")