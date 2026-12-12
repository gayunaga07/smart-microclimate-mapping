
from flask import Flask, request, jsonify, send_from_directory
import os
import json
import time
import threading
import paho.mqtt.client as mqtt

app = Flask(__name__)

sensor_data = {
    "temperature": 0,
    "humidity": 0,
    "air_quality": 45,
    "location": "Area A"
}

BROKER = "broker.hivemq.com"
PORT = 1883
TOPIC = "smm/chennai/demo/7f3a91"


def on_connect(client, userdata, flags, rc):
    print("Connected to MQTT!")
    client.subscribe(TOPIC)
    print("Listening for Wokwi sensor data...")


def on_message(client, userdata, msg):
    global sensor_data

    try:
        data = json.loads(msg.payload.decode())
        data["last_updated"] = time.time()
        sensor_data = data

        print("NEW SENSOR DATA:", sensor_data)

    except Exception as error:
        print("MQTT Error:", error)


def mqtt_worker():
    while True:
        try:
            client = mqtt.Client(
                mqtt.CallbackAPIVersion.VERSION1,
                client_id="smm-dashboard-" + str(int(time.time()))
            )

            client.on_connect = on_connect
            client.on_message = on_message

            client.connect(BROKER, PORT, 60)
            client.loop_forever()

        except Exception as error:
            print("MQTT reconnecting:", error)
            time.sleep(5)


threading.Thread(target=mqtt_worker, daemon=True).start()


@app.route("/")
def home():
    return send_from_directory("frontend", "index.html")


@app.route("/data")
def get_data():
    return jsonify(sensor_data)


@app.route("/sensor", methods=["POST"])
def receive_data():
    global sensor_data
    sensor_data = request.json or {}
    sensor_data["last_updated"] = time.time()

    return jsonify({"status": "success"})


@app.route("/<path:filename>")
def static_files(filename):
    frontend_folder = os.path.join(app.root_path, "frontend")
    return send_from_directory(frontend_folder, filename)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=False)
