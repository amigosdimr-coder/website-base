import uuid
from datetime import datetime

def _slug(title, pid):
    base = "-".join(title.lower().split())
    base = "".join(c for c in base if c.isalnum() or c == "-")
    return f"{base}-{pid[:6]}"

def mk(title, description, price, priceLabel, listingType, propertyType, bhk, bathrooms, areaSqft, city, locality, address, images, amenities, featured=False, furnishing="Semi-Furnished", ageYears=2, parking=1, floor="5 of 20", facing="East", postedByName="Ravi Sharma", postedByPhone="+91 98765 43210", lat=None, lng=None):
    pid = str(uuid.uuid4())
    CITY_COORDS = {
        "Mumbai": (19.0760, 72.8777),
        "Bangalore": (12.9716, 77.5946),
        "Delhi": (28.6139, 77.2090),
        "Gurgaon": (28.4595, 77.0266),
        "Hyderabad": (17.3850, 78.4867),
        "Pune": (18.5204, 73.8567),
    }
    if lat is None or lng is None:
        import random
        clat, clng = CITY_COORDS.get(city, (20.5937, 78.9629))
        random.seed(pid)
        lat = clat + (random.random() - 0.5) * 0.12
        lng = clng + (random.random() - 0.5) * 0.12
    return {
        "id": pid,
        "slug": _slug(title, pid),
        "title": title,
        "description": description,
        "price": price,
        "priceLabel": priceLabel,
        "listingType": listingType,
        "propertyType": propertyType,
        "bhk": bhk,
        "bathrooms": bathrooms,
        "areaSqft": areaSqft,
        "city": city,
        "locality": locality,
        "address": address,
        "lat": lat,
        "lng": lng,
        "images": images,
        "panoramaUrl": "https://pannellum.org/images/alma.jpg",
        "amenities": amenities,
        "furnishing": furnishing,
        "ageYears": ageYears,
        "parking": parking,
        "floor": floor,
        "facing": facing,
        "postedBy": "Owner",
        "postedByName": postedByName,
        "postedByPhone": postedByPhone,
        "featured": featured,
        "createdAt": datetime.utcnow(),
    }

# Image pools
EXT1 = "https://images.unsplash.com/photo-1594146032116-80033545b0b8?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
EXT2 = "https://images.unsplash.com/photo-1648197685224-18c96a8d116d?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
EXT3 = "https://images.unsplash.com/photo-1723110994499-df46435aa4b3?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
EXT4 = "https://images.unsplash.com/photo-1722421492323-eaf9c401befe?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
EXT5 = "https://images.unsplash.com/photo-1721815693498-cc28507c0ba2?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
LR1 = "https://images.unsplash.com/photo-1680416124510-5eae1beca412?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
LR2 = "https://images.unsplash.com/photo-1715985160053-d339e8b6eb94?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
LR3 = "https://images.unsplash.com/photo-1738168246881-40f35f8aba0a?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
LR4 = "https://images.unsplash.com/photo-1738168279272-c08d6dd22002?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
LR5 = "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
LR6 = "https://images.unsplash.com/photo-1649083048770-82e8ffd80431?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
LR7 = "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
LR8 = "https://images.unsplash.com/photo-1655265173030-d00b02130c51?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
BR1 = "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
BR2 = "https://images.unsplash.com/photo-1586105251261-72a756497a11?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
BR3 = "https://images.unsplash.com/photo-1562438668-bcf0ca6578f0?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
KT1 = "https://images.pexels.com/photos/8142046/pexels-photo-8142046.jpeg?auto=compress&cs=tinysrgb&w=1600"
KT2 = "https://images.unsplash.com/photo-1696986681606-b156ccd761c5?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
KT3 = "https://images.unsplash.com/photo-1632583824020-937ae9564495?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
KT4 = "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
P1 = "https://images.pexels.com/photos/8082227/pexels-photo-8082227.jpeg?auto=compress&cs=tinysrgb&w=1600"
P2 = "https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1600"

AMEN_A = ["Swimming Pool", "Gym", "24x7 Security", "Power Backup", "Clubhouse", "Kids Play Area"]
AMEN_B = ["Lift", "Reserved Parking", "Intercom", "Rain Water Harvesting", "Vaastu Compliant"]
AMEN_C = ["Garden", "Jogging Track", "Community Hall", "CCTV", "Visitor Parking"]

PROPERTIES = [
    mk("3 BHK Sea-Facing Apartment in Bandra West", "Stunning 3 BHK apartment with breath-taking Arabian Sea views. Located in the heart of Bandra West, this residence offers modern interiors, imported marble flooring and a spacious balcony. Walking distance to Carter Road and Linking Road.", 42500000, "4.25 Cr", "sale", "apartment", 3, 3, 1650, "Mumbai", "Bandra West", "Turner Road, Bandra West, Mumbai 400050", [LR1, EXT1, BR1, KT1, LR5], AMEN_A + AMEN_B, featured=True, floor="18 of 32", facing="West", furnishing="Fully-Furnished", ageYears=3, parking=2),
    mk("4 BHK Luxury Villa in Whitefield", "Contemporary villa with private garden and rooftop terrace. Gated community with world-class amenities. Close to ITPL and international schools.", 32500000, "3.25 Cr", "sale", "villa", 4, 4, 3200, "Bangalore", "Whitefield", "Palm Meadows, Whitefield, Bangalore 560066", [EXT3, LR2, BR2, KT2, P1], AMEN_A + AMEN_C, featured=True, floor="G+2", facing="North-East", furnishing="Fully-Furnished", ageYears=1, parking=3),
    mk("2 BHK Modern Flat in Powai", "Elegant 2 BHK with modular kitchen and lake view. Prime location near Hiranandani Gardens with easy access to IIT Bombay.", 18500000, "1.85 Cr", "sale", "apartment", 2, 2, 1050, "Mumbai", "Powai", "Hiranandani Gardens, Powai, Mumbai 400076", [LR3, EXT2, BR3, KT3], AMEN_A, featured=True, floor="12 of 24", furnishing="Semi-Furnished", ageYears=5),
    mk("3 BHK Builder Floor in Vasant Vihar", "Independent builder floor with private terrace in one of Delhi's most prestigious neighbourhoods. Recently renovated with premium fittings.", 65000000, "6.5 Cr", "sale", "independent", 3, 3, 2400, "Delhi", "Vasant Vihar", "Poorvi Marg, Vasant Vihar, New Delhi 110057", [LR4, EXT4, KT1, BR1], AMEN_B + AMEN_C, featured=True, floor="2 of 3", facing="South", furnishing="Fully-Furnished", ageYears=2, parking=2),
    mk("3 BHK Apartment for Rent in Koramangala", "Bright and airy 3 BHK for rent in 5th block Koramangala. Fully furnished with all appliances. Ideal for families and working professionals.", 85000, "85,000/mo", "rent", "apartment", 3, 2, 1400, "Bangalore", "Koramangala", "5th Block, Koramangala, Bangalore 560095", [LR5, EXT5, BR2, KT2], AMEN_A, floor="6 of 12", furnishing="Fully-Furnished"),
    mk("2 BHK Flat in Gachibowli", "Modern 2 BHK in a premium high-rise. Close to Financial District and HITEC City. Great connectivity via ORR.", 12500000, "1.25 Cr", "sale", "apartment", 2, 2, 1180, "Hyderabad", "Gachibowli", "DLF Cyber City, Gachibowli, Hyderabad 500032", [LR6, EXT3, BR3, KT3, LR7], AMEN_A + AMEN_B, floor="15 of 22", furnishing="Semi-Furnished", ageYears=2),
    mk("4 BHK Penthouse in Golf Course Road", "Ultra-luxury penthouse with panoramic city views, private pool and 5000 sqft of living space. The pinnacle of Gurgaon luxury.", 125000000, "12.5 Cr", "sale", "apartment", 4, 5, 5000, "Gurgaon", "Golf Course Road", "DLF Aralias, Golf Course Road, Gurgaon 122009", [LR7, EXT1, LR2, BR1, KT4, P2], AMEN_A + AMEN_B + AMEN_C, featured=True, floor="28 of 30", facing="East", furnishing="Fully-Furnished", ageYears=1, parking=4),
    mk("2 BHK Apartment for Rent in Kharadi", "Well-designed 2 BHK for rent in gated society. Close to EON IT Park and reputed schools.", 32000, "32,000/mo", "rent", "apartment", 2, 2, 950, "Pune", "Kharadi", "Kolte-Patil Life Republic, Kharadi, Pune 411014", [LR8, EXT2, BR2, KT2], AMEN_A, floor="8 of 15", furnishing="Semi-Furnished"),
    mk("3 BHK Villa in Jubilee Hills", "Beautiful independent villa in the heart of Jubilee Hills. Private lawn, home theatre and modular kitchen.", 55000000, "5.5 Cr", "sale", "villa", 3, 4, 2800, "Hyderabad", "Jubilee Hills", "Road No 45, Jubilee Hills, Hyderabad 500033", [EXT4, LR3, BR3, KT1, P1], AMEN_B + AMEN_C, floor="G+1", facing="North", furnishing="Fully-Furnished", ageYears=4, parking=3),
    mk("1 BHK Studio Apartment in Andheri East", "Compact and modern studio close to Andheri Metro. Perfect starter home or investment property.", 9500000, "95 L", "sale", "apartment", 1, 1, 620, "Mumbai", "Andheri East", "J B Nagar, Andheri East, Mumbai 400059", [LR1, EXT1, KT2], AMEN_B, floor="9 of 18", furnishing="Semi-Furnished", ageYears=3),
    mk("3 BHK Apartment in Baner", "Spacious 3 BHK in gated township. Excellent amenities including clubhouse, pool and gym.", 14500000, "1.45 Cr", "sale", "apartment", 3, 3, 1550, "Pune", "Baner", "Balewadi High Street, Baner, Pune 411045", [LR2, EXT5, BR1, KT3, LR6], AMEN_A + AMEN_B, floor="11 of 18", furnishing="Semi-Furnished", ageYears=2),
    mk("5 BHK Farm House in Chattarpur", "Sprawling farmhouse with orchard, pool and staff quarters. A perfect weekend retreat within the city.", 180000000, "18 Cr", "sale", "villa", 5, 6, 8500, "Delhi", "Chattarpur", "Chattarpur Farms, New Delhi 110074", [EXT3, EXT4, LR4, BR3, KT4, P2], AMEN_A + AMEN_B + AMEN_C, featured=True, floor="G+2", furnishing="Fully-Furnished", ageYears=6, parking=6),
]

def _reel(title, caption, videoUrl, thumbnailUrl, videoType="youtube", city=None, price=None, likes=0, comments=0):
    return {
        "id": str(uuid.uuid4()),
        "propertyId": None,
        "title": title,
        "caption": caption,
        "videoUrl": videoUrl,
        "thumbnailUrl": thumbnailUrl,
        "videoType": videoType,
        "author": "residin.in",
        "likes": likes,
        "comments": comments,
        "city": city,
        "price": price,
        "createdAt": datetime.utcnow(),
    }

V1 = "https://images.unsplash.com/photo-1564078516393-cf04bd966897?crop=entropy&cs=srgb&fm=jpg&q=85&w=800&h=1200&fit=crop"
V2 = "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?crop=entropy&cs=srgb&fm=jpg&q=85&w=800&h=1200&fit=crop"
V3 = "https://images.unsplash.com/photo-1602872029708-84d970d3382b?crop=entropy&cs=srgb&fm=jpg&q=85&w=800&h=1200&fit=crop"
V4 = "https://images.unsplash.com/photo-1680416124510-5eae1beca412?crop=entropy&cs=srgb&fm=jpg&q=85&w=800&h=1200&fit=crop"
V5 = "https://images.unsplash.com/photo-1738168246881-40f35f8aba0a?crop=entropy&cs=srgb&fm=jpg&q=85&w=800&h=1200&fit=crop"
V6 = "https://images.unsplash.com/photo-1723110994499-df46435aa4b3?crop=entropy&cs=srgb&fm=jpg&q=85&w=800&h=1200&fit=crop"

# YouTube shorts / property tour videos (embeddable)
REELS = [
    _reel("Sea view 3 BHK, Bandra", "Wake up to this view every day 🌊 3 BHK sea-facing luxury in Bandra West. Book a visit today.", "https://www.youtube.com/embed/oR7z6ETuh24", V1, city="Mumbai", price="4.25 Cr", likes=1240, comments=87),
    _reel("Whitefield Villa Tour", "Contemporary 4 BHK villa in Whitefield 🏡 rooftop terrace + private garden.", "https://www.youtube.com/embed/YBpF_yEsr1w", V2, city="Bangalore", price="3.25 Cr", likes=980, comments=54),
    _reel("Powai Lake View 2 BHK", "Lake-facing 2 BHK in Hiranandani Gardens. Perfect for young couples.", "https://www.youtube.com/embed/3RmSXQ-Qh3M", V3, city="Mumbai", price="1.85 Cr", likes=760, comments=41),
    _reel("Vasant Vihar Builder Floor", "Old-money Delhi luxury 🏛️ Independent builder floor with terrace.", "https://www.youtube.com/embed/oT7RxrSCVXA", V4, city="Delhi", price="6.5 Cr", likes=2100, comments=132),
    _reel("Golf Course Road Penthouse", "Living the Gurgaon dream ✨ 5000 sqft penthouse with private pool.", "https://www.youtube.com/embed/1p2Wt-U9c6E", V5, city="Gurgaon", price="12.5 Cr", likes=3400, comments=210),
    _reel("Jubilee Hills Villa", "Independent villa in Hyderabad's poshest area 🌿", "https://www.youtube.com/embed/HGYCSJl0Vjs", V6, city="Hyderabad", price="5.5 Cr", likes=670, comments=32),
]

SEED_REVIEWS = [
    {
        "id": str(uuid.uuid4()),
        "name": "Aditya Kumar",
        "rating": 5,
        "comment": "Found my dream 3 BHK in Powai in just 2 weeks. The 360\u00b0 tours saved me so many trips \u2014 by the time I visited in person I already knew this was the one. Highly recommend residin.in!",
        "city": "Mumbai",
        "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
        "createdAt": datetime.utcnow(),
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Priya Menon",
        "rating": 5,
        "comment": "The property reels feature is genius. It felt like scrolling Instagram but every video was a home I could actually rent. Booked a beautiful 2 BHK in Koramangala.",
        "city": "Bangalore",
        "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
        "createdAt": datetime.utcnow(),
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Rahul Bansal",
        "rating": 4,
        "comment": "Great filters, verified listings and the AI assistant genuinely helped me narrow down 40 flats to a shortlist of 5. Would love a bit more inventory in Tier-2 cities.",
        "city": "Gurgaon",
        "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
        "createdAt": datetime.utcnow(),
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Sneha Reddy",
        "rating": 5,
        "comment": "Listed our Jubilee Hills villa here and got 12 qualified enquiries within a week. The team is prompt, the interface is beautiful and everything is transparent.",
        "city": "Hyderabad",
        "avatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
        "createdAt": datetime.utcnow(),
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Arjun Iyer",
        "rating": 5,
        "comment": "The interactive map view is a game changer \u2014 spotted properties near my kids' school in one glance. Best real estate experience in India by far.",
        "city": "Pune",
        "avatar": "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&q=80",
        "createdAt": datetime.utcnow(),
    },
]
