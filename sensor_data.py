
import random

locations = ["Area A", "Area B", "Area C"]

data = []

for area in locations:
    temperature = random.randint(25, 40)
    humidity = random.randint(40, 90)
    air_quality = random.randint(20, 100)

    data.append({
        "location": area,
        "temperature": temperature,
        "humidity": humidity,
        "air_quality": air_quality
    })

print("MICROCLIMATE ANALYSIS")
print("---------------------")

for item in data:
    print(item)

hottest = max(data, key=lambda x: x["temperature"])
coolest = min(data, key=lambda x: x["temperature"])
polluted = max(data, key=lambda x: x["air_quality"])

print("\nHOTTEST LOCATION:", hottest["location"])
print("COOLEST LOCATION:", coolest["location"])
print("HIGHEST POLLUTION SCORE:", polluted["location"])
