from flask import Flask, request, jsonify, send_from_directory
import os
import time

app = Flask(__name__)

sensor_data = {
    "temperature": 0,
    "humidity": 0,
    "location": "Area A"
}

@app.route("/")
def home():
    return send_from_directory("frontend", "index.html")

@app.route("/<path:filename>")
def static_files(filename):
    frontend_folder = os.path.join(app.root_path, "frontend")
    return send_from_directory(frontend_folder, filename)

@app.route("/sensor", methods=["POST"])
def receive_data():
    global sensor_data
    sensor_data = request.json
    sensor_data["last_updated"] = time.time()

    print("NEW SENSOR DATA:", sensor_data)

    return jsonify({
        "status": "success",
        "message": "Sensor data received!"
    })

@app.route("/data")
def get_data():
    return jsonify(sensor_data)

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=False)