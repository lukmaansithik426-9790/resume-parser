import requests
import os

# Create a dummy PDF file
with open("test.pdf", "wb") as f:
    f.write(b"%PDF-1.4 header dummy content")

url = "http://127.0.0.1:8000/upload"
files = {'file': open('test.pdf', 'rb')}

try:
    print(f"Attempting upload to {url}...")
    response = requests.post(url, files=files)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Request failed: {e}")
