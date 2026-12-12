
import json
import paho.mqtt.client as mqtt
import requests

# MQTT server details
BROKER = "broker.hivemq.com"
PORT = 1883
TOPIC = "smm/chennai/demo/7f3a91"

# Called when connected to MQTT
def on_connect(client, userdata, flags, rc):
    print("Connected to MQTT!")
    client.subscribe(TOPIC)
    print("Listening for sensor data...")

# Called whenever sensor data arrives
def on_message(client, userdata, msg):
    try:
        data = json.loads(msg.payload.decode())

        print("\nNEW SENSOR DATA:")
        print(data)

        response = requests.post(
            "http://127.0.0.1:5000/sensor",
            json=data
        )

        print("Flask response:", response.status_code)

    except Exception as error:
        print("Error:", error)

# Create MQTT client
client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION1)

client.on_connect = on_connect
client.on_message = on_message

print("Connecting to MQTT broker...")

client.connect(BROKER, PORT, 60)

client.loop_forever()
