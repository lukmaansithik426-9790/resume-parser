import uvicorn
import os
import sys

if __name__ == "__main__":
    # Ensure backend directory is in path
    sys.path.append(os.path.join(os.getcwd(), "backend"))
    
    print(f"Starting backend from {os.getcwd()}")
    try:
        uvicorn.run("backend.main:app", host="127.0.0.1", port=8000, reload=True)
    except Exception as e:
        print(f"Error starting backend: {e}")
        with open("backend_error.log", "w") as f:
            f.write(str(e))
