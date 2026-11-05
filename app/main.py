from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse

app = FastAPI()

con: list[WebSocket] = []

@app.websocket("/ws")
async def ws_endpoint(websocket: WebSocket):
    await websocket.accept()
    con.append(websocket)

    
    try:
        while True:
            message = await websocket.receive_text()
            
            for client in con.copy():
                try: 
                    await client.send_text(message)
                except (WebSocketDisconnect):
                    if client in con:
                        con.remove(client)       
    except WebSocketDisconnect:
        pass
    finally:
        if websocket in con:
            con.remove(websocket)




app.mount("/", StaticFiles(directory="static", html=True), name="static")