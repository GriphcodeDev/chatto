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
            await websocket.send_text(message)
            print(message)

            for connection in con:
                await connection.send_text(message)
    except WebSocketDisconnect:
        await connection.remove(message)




app.mount("/", StaticFiles(directory="static", html=True), name="static")