from flask import Flask, request, jsonify

app = Flask(__name__)

# Store latest alert
latest_alert = {
    "status": "NO_ALERT",
    "message": "",
    "time": "",
    "location": ""
}

@app.route("/", methods=["GET"])
def home():
    return "🚢 Man Overboard Backend Running"

@app.route("/alert", methods=["POST"])
def receive_alert():
    global latest_alert
    data = request.json

    latest_alert["status"] = "ALERT"
    latest_alert["message"] = data.get("message", "MAN OVERBOARD")
    latest_alert["time"] = data.get("time", "UNKNOWN")
    latest_alert["location"] = data.get("location", "UNKNOWN")

    print("\n" + "="*40)
    print("🚨🚨 MAN OVERBOARD ALERT 🚨🚨")
    print(f"Time     : {latest_alert['time']}")
    print(f"Location : {latest_alert['location']}")
    print("="*40 + "\n")

    return jsonify({"success": True}), 200

@app.route("/get_alert", methods=["GET"])
def get_alert():
    return jsonify(latest_alert)

if __name__ == "__main__":
    app.run(debug=True)
