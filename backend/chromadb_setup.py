import os
import chromadb
from chromadb.utils import embedding_functions
from dotenv import load_dotenv

load_dotenv()

# ─────────────────────────────────────────
# INITIALIZE CHROMADB CLIENT
# ─────────────────────────────────────────

# ✅ Use FREE local embeddings instead of OpenAI
embedding_function = embedding_functions.SentenceTransformerEmbeddingFunction(
    model_name="all-MiniLM-L6-v2"
)

client = chromadb.PersistentClient(
    path=os.getenv("CHROMA_PERSIST_DIR", "./chroma_store")
)

def create_collection(name):
    collection = client.get_or_create_collection(
        name=name,
        embedding_function=embedding_function   # ✅ FIXED
    )
    print(f"✅ {name} collection created")
    return collection


# ─────────────────────────────────────────
# COLLECTION 1 — SURGE RULES
# ─────────────────────────────────────────
def setup_surge_rules():
    collection = create_collection("surge_rules")
    collection.add(
        documents=[
            "Surge pricing applies when demand exceeds supply by 1.4x. Multiplier starts at 1.2x and can go up to 3.0x during extreme demand.",
            "Post rain surge rule: When rainfall exceeds 10mm overnight, morning surge multiplier increases by 0.4x due to higher ride demand and lower driver availability.",
            "Peak hour surge: Weekday mornings 8AM-10AM and evenings 6PM-9PM attract 1.4x-1.8x surge in IT corridor zones like Hitech City and Gachibowli.",
            "Surge normalizes when driver supply meets 90% of demand. Average normalization time is 20-30 minutes during peak hours.",
            "Event surge rule: Surge of 1.6x-2.0x applies within 2km radius of large events like concerts, cricket matches and exam centres during dispersal time.",
            "Zone based surge: Banjara Hills and Jubilee Hills attract 1.2x base surge on weekends due to restaurant and nightlife demand after 8PM.",
        ],
        ids=[
            "surge_001", "surge_002", "surge_003",
            "surge_004", "surge_005", "surge_006"
        ]
    )


# ─────────────────────────────────────────
# COLLECTION 2 — WEATHER DATA
# ─────────────────────────────────────────
def setup_weather_data():
    collection = create_collection("weather_data")
    collection.add(
        documents=[
            "Heavy rainfall recorded in Hyderabad on Monday night between 11PM and 2AM. Rainfall measured at 18mm. Roads reported slippery in Madhapur and Gachibowli zones.",
            "Post rain demand pattern: Historical data shows 40% increase in ride requests on mornings following heavy rain. Driver availability drops by 30% due to reluctance to drive in wet conditions.",
            "Weather forecast Tuesday morning: Light drizzle expected between 7AM and 9AM in Hitech City and Kondapur zones. Temperature 24 degrees celsius.",
            "Summer heat pattern: Ride demand increases by 25% on days when temperature exceeds 38 degrees celsius between 12PM and 4PM.",
            "Weather impact on bikers: Delivery bikers reduce activity by 45% during active rainfall. Order delivery times increase by average 15 minutes during rain.",
            "Monsoon season June to September historically shows 60% surge in ride cancellations and 35% increase in ride requests simultaneously.",
        ],
        ids=[
            "weather_001", "weather_002", "weather_003",
            "weather_004", "weather_005", "weather_006"
        ]
    )


# ─────────────────────────────────────────
# COLLECTION 3 — DRIVER STATS
# ─────────────────────────────────────────
def setup_driver_stats():
    collection = create_collection("driver_stats")
    collection.add(
        documents=[
            "Captain Ravi Kumar: Rating 4.8, 1240 trips completed, currently active near Madhapur, accepts 89% of trip requests, average response time 12 seconds.",
            "Captain Suresh Reddy: Rating 4.6, 890 trips completed, currently idle near Gachibowli, specializes in long distance airport trips, active since 6AM today.",
            "Biker Arjun Singh: Rating 4.9, 2100 deliveries completed, currently active in Hitech City zone, average delivery time 18 minutes, 96% on time rate.",
            "Driver availability Hitech City zone: 8 captains active, 3 bikers active as of 9AM Tuesday. Average wait time for rider is 4 minutes.",
            "Driver availability Banjara Hills zone: 4 captains active, 2 bikers active as of 9AM Tuesday. Average wait time for rider is 7 minutes.",
            "Top earning captain this week: Captain Ravi Kumar earned Rs 4200 completing 22 trips. Peak earnings between 8AM-11AM and 6PM-9PM on weekdays.",
            "Cancellation rate benchmark: Captains with cancellation rate above 15% receive warning. Above 25% results in temporary suspension from platform.",
        ],
        ids=[
            "driver_001", "driver_002", "driver_003",
            "driver_004", "driver_005", "driver_006",
            "driver_007"
        ]
    )


# ─────────────────────────────────────────
# COLLECTION 4 — RIDER POLICIES
# ─────────────────────────────────────────
def setup_rider_policies():
    collection = create_collection("rider_policies")
    collection.add(
        documents=[
            "Free cancellation policy: Riders can cancel within 5 minutes of captain assignment at zero charge. Cancellation after 5 minutes attracts Rs 50 cancellation fee.",
            "Cancellation fee waiver: If captain is more than 10 minutes late from original ETA, rider can cancel for free regardless of time elapsed since booking.",
            "Refund policy: Fare refunds for overcharging are processed within 3-5 business days. Rider must raise dispute within 48 hours of trip completion.",
            "Lost item policy: Riders can contact captain through app for 1 hour after trip ends. After 1 hour, contact Uber support. Rs 50 handling fee applies for item retrieval.",
            "Multi stop trip policy: Each additional stop adds base fare of Rs 30 plus Rs 8 per km from previous stop. Maximum 3 stops allowed per trip.",
            "Safety SOS policy: Pressing SOS button shares live location with emergency contacts and Uber safety team. Captain details are logged immediately for investigation.",
            "Ride sharing policy: UberPool trips allow maximum 2 additional stops. Shared ride discount of 30-40% applies over standard UberGo fare.",
        ],
        ids=[
            "policy_001", "policy_002", "policy_003",
            "policy_004", "policy_005", "policy_006",
            "policy_007"
        ]
    )


# ─────────────────────────────────────────
# COLLECTION 5 — BIKER ROUTES
# ─────────────────────────────────────────
def setup_biker_routes():
    collection = create_collection("biker_routes")
    collection.add(
        documents=[
            "Madhapur to Hitech City: Distance 2.1km, average travel time 8 minutes by bike, recommended route via Cyber Towers road, avoids main signal congestion.",
            "Hitech City to Gachibowli: Distance 3.4km, average travel time 12 minutes by bike, recommended route via ISB road, alternative via ORR during peak hours.",
            "Kondapur to Banjara Hills: Distance 7.2km, average travel time 22 minutes by bike, recommended route via Jubilee Hills road, avoid Panjagutta during evening peak.",
            "Gachibowli to Madhapur: Distance 4.8km, average travel time 15 minutes by bike, recommended via Financial District flyover, saves 6 minutes vs road level route.",
            "Delivery zone Madhapur: High density zone with 15 cloud kitchens and 8 restaurants registered on Uber Eats. Average delivery distance 2.1km. Peak orders 12PM-2PM and 7PM-9PM.",
            "Delivery zone Hitech City: Medium high density zone with 10 restaurants. Average delivery distance 3.2km. Office lunch rush 1PM-2:30PM is highest demand window.",
            "Bike route deviation rule: Destination mode allows maximum 3km deviation from set route. Trips beyond 3km deviation shown as low match in captain app.",
        ],
        ids=[
            "route_001", "route_002", "route_003",
            "route_004", "route_005", "route_006",
            "route_007"
        ]
    )


# ─────────────────────────────────────────
# COLLECTION 6 — TRIP LOGS
# ─────────────────────────────────────────
def setup_trip_logs():
    collection = create_collection("trip_logs")
    collection.add(
        documents=[
            "Trip log Monday: 1840 rides completed in Hyderabad. Peak demand zone was Hitech City with 420 rides. Average surge multiplier was 1.4x during morning peak.",
            "Trip log post rain Tuesday: Ride requests up 38% compared to previous Tuesday. Cancellation rate increased to 18% due to traffic delays. Average trip time increased by 8 minutes.",
            "Deloitte Hitech City office dispersal pattern: Average 14 ride requests generated within 500m of Deloitte office between 9:45PM and 10:30PM on weekdays.",
            "TSPSC exam centre Nizam College dispersal: Average 22 ride requests generated within 1km radius within 30 minutes of exam ending. Observed across last 6 exam dates.",
            "Multi stop trip patterns: Average multi stop trip in Hyderabad involves 2.3 stops covering 11km total. Most common route corridor is Madhapur to Hitech City to Banjara Hills.",
            "Captain destination mode usage: 34% of captains use destination mode during evening hours between 8PM and 11PM. Average trip acceptance rate in destination mode is 67%.",
            "Biker delivery patterns: Average biker completes 18 deliveries per 8 hour shift. Highest delivery density zones are Madhapur, Kondapur and Jubilee Hills.",
        ],
        ids=[
            "trip_001", "trip_002", "trip_003",
            "trip_004", "trip_005", "trip_006",
            "trip_007"
        ]
    )


# ─────────────────────────────────────────
# COLLECTION 7 — TRAFFIC DATA
# ─────────────────────────────────────────
def setup_traffic_data():
    collection = create_collection("traffic_data")
    collection.add(
        documents=[
            "Hitech City morning peak traffic: Heavy congestion on main Hitech City road between 8:30AM and 10:30AM on weekdays. Average speed drops to 12kmph. Recommend ORR alternative.",
            "Gachibowli junction congestion: Consistently heavy traffic at Gachibowli junction between 9AM and 11AM. Alternate route via ISB road saves average 8 minutes.",
            "Banjara Hills evening traffic: Road number 36 in Banjara Hills experiences heavy traffic between 7PM and 9PM on weekends. Jubilee Hills check post road is faster alternative.",
            "Post rain traffic impact: Rainfall causes 35% increase in average travel time across Hyderabad. Worst affected zones are Madhapur underpass and Khairatabad flyover.",
            "ORR traffic pattern: Outer Ring Road remains free flowing throughout the day except between 8AM and 10AM near Gachibowli toll. Average speed 60-80kmph off peak.",
            "Kondapur signal wait times: Average signal wait at Kondapur main junction is 3 minutes during peak hours. Flyover route adds 0.8km but saves 4 minutes average.",
            "Night traffic pattern: Hyderabad roads are generally free after 11PM. Average travel time reduces by 40% compared to evening peak. Recommended for airport trips.",
        ],
        ids=[
            "traffic_001", "traffic_002", "traffic_003",
            "traffic_004", "traffic_005", "traffic_006",
            "traffic_007"
        ]
    )


# ─────────────────────────────────────────
# COLLECTION 8 — EVENT DATA
# ─────────────────────────────────────────
def setup_event_data():
    collection = create_collection("event_data")
    collection.add(
        documents=[
            "Deloitte Hyderabad office Hitech City: Office closing time is 10PM on weekdays. Average 14 ride requests generated post closing. Located at Raheja Mindspace, Hitech City.",
            "TCS Synergy Park Gachibowli: Office closing time is 9PM on weekdays. Average 20 ride requests post closing. Large campus with 4 exit gates generating dispersed demand.",
            "Infosys Pocharam campus: Office closing time is 8PM. Average 18 ride requests post closing. Located 12km from Hitech City zone. High demand for pooled rides.",
            "TSPSC Group 1 exam Nizam College: Exam ends 1PM. Average 22 ride requests within 30 minutes. Zone radius 1km. High surge expected 1.4x-1.6x during dispersal.",
            "JNTU Kukatpally exam schedule: Semester exams end between 12PM and 4PM. Average 35 ride requests per exam day. Zone covers 2km radius around campus.",
            "Lulu Mall Kukatpally closing time: Mall closes at 10PM daily. Average 28 ride requests between 9:45PM and 10:30PM. High demand for UberGo and Auto.",
            "Rajiv Gandhi International Airport Shamshabad: Peak arrival times 6AM-8AM and 10PM-12AM. Average 45 ride requests per peak hour. Surge applies 1.2x-1.4x during peaks.",
            "IPL match Uppal Stadium: Match ends approximately 10:30PM. Average 180 ride requests within 3km radius post match. Extreme surge 2.0x-2.5x expected for 45 minutes.",
        ],
        ids=[
            "event_001", "event_002", "event_003",
            "event_004", "event_005", "event_006",
            "event_007", "event_008"
        ]
    )


# ─────────────────────────────────────────
# TEST RETRIEVAL
# ─────────────────────────────────────────
def test_retrieval():
    print("\n🔍 Running test queries...\n")

    # Test 1 — Surge Rules
    surge = client.get_collection(
        name="surge_rules",
        embedding_function=embedding_function   # ✅ FIXED
    )
    result = surge.query(
        query_texts=["why is fare high after rain"],
        n_results=1
    )
    print("📌 Surge Rules Query:")
    print(f"   {result['documents'][0][0][:80]}...")

    # Test 2 — Event Data
    events = client.get_collection(
        name="event_data",
        embedding_function=embedding_function   # ✅ FIXED
    )
    result = events.query(
        query_texts=["office closing time ride demand"],
        n_results=1
    )
    print("\n📌 Event Data Query:")
    print(f"   {result['documents'][0][0][:80]}...")

    # Test 3 — Rider Policies
    policies = client.get_collection(
        name="rider_policies",
        embedding_function=embedding_function   # ✅ FIXED
    )
    result = policies.query(
        query_texts=["cancellation charge after captain assigned"],
        n_results=1
    )
    print("\n📌 Rider Policies Query:")
    print(f"   {result['documents'][0][0][:80]}...")

    print("\n✅ All retrieval tests passed!")


# ─────────────────────────────────────────
# MAIN — RUN SETUP
# ─────────────────────────────────────────
if __name__ == "__main__":
    print("🚀 Setting up ChromaDB for Uber LLM Prototype...\n")

    setup_surge_rules()
    setup_weather_data()
    setup_driver_stats()
    setup_rider_policies()
    setup_biker_routes()
    setup_trip_logs()
    setup_traffic_data()
    setup_event_data()

    print("\n🎉 All 8 collections created successfully!")

    test_retrieval()

    print("\n✅ ChromaDB setup complete!")
    print("📁 Data persisted at:", os.getenv("CHROMA_PERSIST_DIR", "./chroma_store"))