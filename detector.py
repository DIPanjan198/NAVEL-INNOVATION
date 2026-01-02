import cv2
import time
import requests

BACKEND_URL = "http://127.0.0.1:5000/alert"

cap = cv2.VideoCapture(0)

if not cap.isOpened():
    print("❌ Camera not accessible")
    exit()

print("📷 Camera started. Press 'q' to quit.")

alert_sent = False

while True:
    ret, frame = cap.read()
    if not ret:
        break

    cv2.imshow("Detection Camera", frame)

    # Simulated detection (press 'f' to simulate fall)
    key = cv2.waitKey(1) & 0xFF

    if key == ord('f') and not alert_sent:
        alert_data = {
            "message": "MAN OVERBOARD DETECTED",
            "time": time.strftime("%H:%M:%S"),
            "location": "Ship Deck Camera 1"
        }

        try:
            requests.post(BACKEND_URL, json=alert_data)
            print("🚨 ALERT SENT TO BACKEND 🚨")
            alert_sent = True
        except:
            print("❌ Failed to send alert")

    if key == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
