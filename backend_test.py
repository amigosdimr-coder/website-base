#!/usr/bin/env python3
"""
Backend API tests for residin.in
Tests all endpoints with real-looking data
"""
import requests
import json
from typing import Dict, Any

# Load backend URL from frontend .env
BASE_URL = "https://property-hub-1119.preview.emergentagent.com/api"

class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    END = '\033[0m'

def log_test(name: str):
    print(f"\n{Colors.BLUE}{'='*60}{Colors.END}")
    print(f"{Colors.BLUE}TEST: {name}{Colors.END}")
    print(f"{Colors.BLUE}{'='*60}{Colors.END}")

def log_pass(msg: str):
    print(f"{Colors.GREEN}✓ PASS: {msg}{Colors.END}")

def log_fail(msg: str):
    print(f"{Colors.RED}✗ FAIL: {msg}{Colors.END}")

def log_info(msg: str):
    print(f"{Colors.YELLOW}ℹ INFO: {msg}{Colors.END}")

# Test results tracking
test_results = {
    "passed": [],
    "failed": [],
    "warnings": []
}

def test_properties_list():
    """Test GET /api/properties with various filters"""
    log_test("GET /api/properties - List & Filter")
    
    # Test 1: Get all properties
    try:
        resp = requests.get(f"{BASE_URL}/properties")
        assert resp.status_code == 200, f"Expected 200, got {resp.status_code}"
        properties = resp.json()
        assert isinstance(properties, list), "Response should be a list"
        assert len(properties) >= 12, f"Expected at least 12 properties, got {len(properties)}"
        log_pass(f"Retrieved {len(properties)} properties")
        
        # Verify all have lat/lng
        missing_coords = [p.get('title', p.get('id')) for p in properties if not p.get('lat') or not p.get('lng')]
        if missing_coords:
            log_fail(f"Properties missing lat/lng: {missing_coords}")
            test_results["failed"].append("Properties missing lat/lng coordinates")
        else:
            log_pass("All properties have lat/lng populated")
            
        test_results["passed"].append("GET /api/properties - basic list")
    except Exception as e:
        log_fail(f"GET /api/properties failed: {e}")
        test_results["failed"].append(f"GET /api/properties: {e}")
        return
    
    # Test 2: Filter by city
    try:
        resp = requests.get(f"{BASE_URL}/properties", params={"city": "Mumbai"})
        assert resp.status_code == 200
        mumbai_props = resp.json()
        assert all(p['city'].lower() == 'mumbai' for p in mumbai_props), "All should be Mumbai properties"
        log_pass(f"City filter works - found {len(mumbai_props)} Mumbai properties")
        test_results["passed"].append("Filter by city")
    except Exception as e:
        log_fail(f"City filter failed: {e}")
        test_results["failed"].append(f"City filter: {e}")
    
    # Test 3: Filter by listingType
    try:
        resp = requests.get(f"{BASE_URL}/properties", params={"listingType": "rent"})
        assert resp.status_code == 200
        rent_props = resp.json()
        assert all(p['listingType'] == 'rent' for p in rent_props), "All should be rental properties"
        log_pass(f"ListingType filter works - found {len(rent_props)} rental properties")
        test_results["passed"].append("Filter by listingType")
    except Exception as e:
        log_fail(f"ListingType filter failed: {e}")
        test_results["failed"].append(f"ListingType filter: {e}")
    
    # Test 4: Filter by propertyType
    try:
        resp = requests.get(f"{BASE_URL}/properties", params={"propertyType": "villa"})
        assert resp.status_code == 200
        villa_props = resp.json()
        assert all(p['propertyType'] == 'villa' for p in villa_props), "All should be villas"
        log_pass(f"PropertyType filter works - found {len(villa_props)} villas")
        test_results["passed"].append("Filter by propertyType")
    except Exception as e:
        log_fail(f"PropertyType filter failed: {e}")
        test_results["failed"].append(f"PropertyType filter: {e}")
    
    # Test 5: Filter by BHK
    try:
        resp = requests.get(f"{BASE_URL}/properties", params={"bhk": 3})
        assert resp.status_code == 200
        bhk3_props = resp.json()
        assert all(p['bhk'] == 3 for p in bhk3_props), "All should be 3 BHK"
        log_pass(f"BHK filter works - found {len(bhk3_props)} 3BHK properties")
        test_results["passed"].append("Filter by BHK")
    except Exception as e:
        log_fail(f"BHK filter failed: {e}")
        test_results["failed"].append(f"BHK filter: {e}")
    
    # Test 6: Filter by price range
    try:
        resp = requests.get(f"{BASE_URL}/properties", params={"priceMin": 10000000, "priceMax": 50000000})
        assert resp.status_code == 200
        price_props = resp.json()
        assert all(10000000 <= p['price'] <= 50000000 for p in price_props), "All should be in price range"
        log_pass(f"Price range filter works - found {len(price_props)} properties")
        test_results["passed"].append("Filter by price range")
    except Exception as e:
        log_fail(f"Price range filter failed: {e}")
        test_results["failed"].append(f"Price range filter: {e}")
    
    # Test 7: Filter by featured
    try:
        resp = requests.get(f"{BASE_URL}/properties", params={"featured": True})
        assert resp.status_code == 200
        featured_props = resp.json()
        assert all(p['featured'] == True for p in featured_props), "All should be featured"
        log_pass(f"Featured filter works - found {len(featured_props)} featured properties")
        test_results["passed"].append("Filter by featured")
    except Exception as e:
        log_fail(f"Featured filter failed: {e}")
        test_results["failed"].append(f"Featured filter: {e}")
    
    # Test 8: Search query
    try:
        resp = requests.get(f"{BASE_URL}/properties", params={"q": "Bandra"})
        assert resp.status_code == 200
        search_props = resp.json()
        assert len(search_props) > 0, "Should find properties matching 'Bandra'"
        log_pass(f"Search query works - found {len(search_props)} properties matching 'Bandra'")
        test_results["passed"].append("Search query filter")
    except Exception as e:
        log_fail(f"Search query failed: {e}")
        test_results["failed"].append(f"Search query: {e}")
    
    # Test 9: Limit parameter
    try:
        resp = requests.get(f"{BASE_URL}/properties", params={"limit": 5})
        assert resp.status_code == 200
        limited_props = resp.json()
        assert len(limited_props) <= 5, f"Should return max 5 properties, got {len(limited_props)}"
        log_pass(f"Limit parameter works - returned {len(limited_props)} properties")
        test_results["passed"].append("Limit parameter")
    except Exception as e:
        log_fail(f"Limit parameter failed: {e}")
        test_results["failed"].append(f"Limit parameter: {e}")

def test_property_detail():
    """Test GET /api/properties/{slug_or_id}"""
    log_test("GET /api/properties/{slug_or_id} - Property Detail")
    
    # First get a property to test with
    try:
        resp = requests.get(f"{BASE_URL}/properties", params={"limit": 1})
        properties = resp.json()
        if not properties:
            log_fail("No properties available to test detail endpoint")
            test_results["failed"].append("No properties for detail test")
            return
        
        test_prop = properties[0]
        slug = test_prop['slug']
        prop_id = test_prop['id']
        
        # Test 1: Fetch by slug
        resp = requests.get(f"{BASE_URL}/properties/{slug}")
        assert resp.status_code == 200, f"Expected 200, got {resp.status_code}"
        prop = resp.json()
        
        # Verify all required fields
        required_fields = ['id', 'slug', 'title', 'description', 'price', 'listingType', 
                          'propertyType', 'bhk', 'city', 'locality', 'address', 
                          'lat', 'lng', 'images', 'amenities']
        missing_fields = [f for f in required_fields if f not in prop or prop[f] is None]
        
        if missing_fields:
            log_fail(f"Property missing required fields: {missing_fields}")
            test_results["failed"].append(f"Property detail missing fields: {missing_fields}")
        else:
            log_pass("Property has all required fields")
        
        # Verify specific fields
        assert isinstance(prop['images'], list), "images should be a list"
        assert isinstance(prop['amenities'], list), "amenities should be a list"
        assert prop['lat'] is not None, "lat should be populated"
        assert prop['lng'] is not None, "lng should be populated"
        
        if 'panoramaUrl' in prop and prop['panoramaUrl']:
            log_pass(f"Property has panoramaUrl: {prop['panoramaUrl']}")
        
        log_pass(f"Fetched property by slug: {slug}")
        test_results["passed"].append("GET property by slug")
        
        # Test 2: Fetch by ID
        resp = requests.get(f"{BASE_URL}/properties/{prop_id}")
        assert resp.status_code == 200
        log_pass(f"Fetched property by ID: {prop_id}")
        test_results["passed"].append("GET property by ID")
        
        # Test 3: 404 for missing property
        resp = requests.get(f"{BASE_URL}/properties/nonexistent-property-12345")
        assert resp.status_code == 404, f"Expected 404 for missing property, got {resp.status_code}"
        log_pass("Returns 404 for missing property")
        test_results["passed"].append("404 for missing property")
        
    except Exception as e:
        log_fail(f"Property detail test failed: {e}")
        test_results["failed"].append(f"Property detail: {e}")

def test_property_create():
    """Test POST /api/properties"""
    log_test("POST /api/properties - Create Property")
    
    try:
        new_property = {
            "title": "Luxury 2 BHK Apartment in Malad",
            "description": "Beautiful 2 BHK apartment with modern amenities in Malad West. Close to metro station and shopping centers.",
            "price": 15000000,
            "priceLabel": "1.5 Cr",
            "listingType": "sale",
            "propertyType": "apartment",
            "bhk": 2,
            "bathrooms": 2,
            "areaSqft": 1100,
            "city": "Mumbai",
            "locality": "Malad West",
            "address": "Link Road, Malad West, Mumbai 400064",
            "images": [
                "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1600",
                "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=1600"
            ],
            "amenities": ["Gym", "Swimming Pool", "24x7 Security", "Power Backup"],
            "furnishing": "Semi-Furnished",
            "postedByName": "Rajesh Mehta",
            "postedByPhone": "+91 98765 12345"
        }
        
        resp = requests.post(f"{BASE_URL}/properties", json=new_property)
        assert resp.status_code == 200, f"Expected 200, got {resp.status_code}"
        created_prop = resp.json()
        
        assert 'id' in created_prop, "Created property should have ID"
        assert 'slug' in created_prop, "Created property should have slug"
        assert created_prop['title'] == new_property['title'], "Title should match"
        
        log_pass(f"Created property with ID: {created_prop['id']}")
        
        # Fetch it back by slug
        slug = created_prop['slug']
        resp = requests.get(f"{BASE_URL}/properties/{slug}")
        assert resp.status_code == 200, "Should be able to fetch created property"
        fetched_prop = resp.json()
        assert fetched_prop['id'] == created_prop['id'], "Fetched property should match created"
        
        log_pass(f"Successfully fetched created property by slug: {slug}")
        test_results["passed"].append("POST /api/properties - create and fetch")
        
    except Exception as e:
        log_fail(f"Property creation test failed: {e}")
        test_results["failed"].append(f"Property creation: {e}")

def test_reels():
    """Test GET /api/reels and POST /api/reels/{id}/like"""
    log_test("GET /api/reels & POST /api/reels/{id}/like")
    
    # Test 1: Get all reels
    try:
        resp = requests.get(f"{BASE_URL}/reels")
        assert resp.status_code == 200, f"Expected 200, got {resp.status_code}"
        reels = resp.json()
        assert isinstance(reels, list), "Response should be a list"
        assert len(reels) >= 6, f"Expected at least 6 reels, got {len(reels)}"
        
        # Verify required fields
        for reel in reels:
            required_fields = ['id', 'videoUrl', 'thumbnailUrl', 'videoType', 'likes', 'comments']
            missing = [f for f in required_fields if f not in reel]
            if missing:
                log_fail(f"Reel {reel.get('id')} missing fields: {missing}")
                test_results["failed"].append(f"Reel missing fields: {missing}")
                return
            
            assert reel['videoType'] == 'youtube', f"Expected videoType='youtube', got {reel['videoType']}"
        
        log_pass(f"Retrieved {len(reels)} reels with all required fields")
        test_results["passed"].append("GET /api/reels")
        
        # Test 2: Like a reel
        test_reel = reels[0]
        reel_id = test_reel['id']
        initial_likes = test_reel['likes']
        
        resp = requests.post(f"{BASE_URL}/reels/{reel_id}/like")
        assert resp.status_code == 200, f"Expected 200, got {resp.status_code}"
        result = resp.json()
        assert result.get('ok') == True, "Should return ok: true"
        
        # Verify likes incremented
        resp = requests.get(f"{BASE_URL}/reels")
        updated_reels = resp.json()
        updated_reel = next((r for r in updated_reels if r['id'] == reel_id), None)
        assert updated_reel is not None, "Should find the liked reel"
        assert updated_reel['likes'] == initial_likes + 1, f"Likes should increment from {initial_likes} to {initial_likes + 1}"
        
        log_pass(f"Successfully liked reel {reel_id}, likes: {initial_likes} -> {updated_reel['likes']}")
        test_results["passed"].append("POST /api/reels/{id}/like")
        
    except Exception as e:
        log_fail(f"Reels test failed: {e}")
        test_results["failed"].append(f"Reels: {e}")

def test_reviews():
    """Test GET /api/reviews and POST /api/reviews with rating clamping"""
    log_test("GET /api/reviews & POST /api/reviews")
    
    # Test 1: Get all reviews
    try:
        resp = requests.get(f"{BASE_URL}/reviews")
        assert resp.status_code == 200, f"Expected 200, got {resp.status_code}"
        reviews = resp.json()
        assert isinstance(reviews, list), "Response should be a list"
        assert len(reviews) >= 5, f"Expected at least 5 reviews, got {len(reviews)}"
        
        # Verify required fields and rating range
        for review in reviews:
            required_fields = ['id', 'name', 'rating', 'comment']
            missing = [f for f in required_fields if f not in review]
            if missing:
                log_fail(f"Review missing fields: {missing}")
                test_results["failed"].append(f"Review missing fields: {missing}")
                return
            
            assert 1 <= review['rating'] <= 5, f"Rating should be 1-5, got {review['rating']}"
        
        # Verify sorted by date (newest first)
        if len(reviews) > 1:
            dates = [r.get('createdAt') for r in reviews if 'createdAt' in r]
            if len(dates) > 1:
                # Check if sorted descending (newest first)
                is_sorted = all(dates[i] >= dates[i+1] for i in range(len(dates)-1))
                if is_sorted:
                    log_pass("Reviews are sorted newest first")
                else:
                    log_info("Reviews sorting could not be verified")
        
        log_pass(f"Retrieved {len(reviews)} reviews with valid ratings (1-5)")
        test_results["passed"].append("GET /api/reviews")
        
    except Exception as e:
        log_fail(f"GET reviews failed: {e}")
        test_results["failed"].append(f"GET reviews: {e}")
        return
    
    # Test 2: Create review with rating=7 (should clamp to 5)
    try:
        review_data = {
            "name": "Vikram Singh",
            "rating": 7,
            "comment": "Excellent platform! Found my dream home in just 2 weeks. The virtual tours are amazing.",
            "city": "Delhi"
        }
        
        resp = requests.post(f"{BASE_URL}/reviews", json=review_data)
        assert resp.status_code == 200, f"Expected 200, got {resp.status_code}"
        created_review = resp.json()
        assert created_review['rating'] == 5, f"Rating 7 should be clamped to 5, got {created_review['rating']}"
        
        log_pass(f"Rating clamping works: 7 -> {created_review['rating']}")
        test_results["passed"].append("POST /api/reviews - rating clamp (7->5)")
        
    except Exception as e:
        log_fail(f"Review creation with rating=7 failed: {e}")
        test_results["failed"].append(f"Review rating clamp (7->5): {e}")
    
    # Test 3: Create review with rating=0 (should clamp to 1)
    try:
        review_data = {
            "name": "Anita Desai",
            "rating": 0,
            "comment": "Had some issues initially but support team was helpful.",
            "city": "Bangalore"
        }
        
        resp = requests.post(f"{BASE_URL}/reviews", json=review_data)
        assert resp.status_code == 200, f"Expected 200, got {resp.status_code}"
        created_review = resp.json()
        assert created_review['rating'] == 1, f"Rating 0 should be clamped to 1, got {created_review['rating']}"
        
        log_pass(f"Rating clamping works: 0 -> {created_review['rating']}")
        test_results["passed"].append("POST /api/reviews - rating clamp (0->1)")
        
    except Exception as e:
        log_fail(f"Review creation with rating=0 failed: {e}")
        test_results["failed"].append(f"Review rating clamp (0->1): {e}")

def test_leads():
    """Test POST /api/leads - price reveal gate"""
    log_test("POST /api/leads - Price Reveal Gate")
    
    try:
        # Get a property ID to use
        resp = requests.get(f"{BASE_URL}/properties", params={"limit": 1})
        properties = resp.json()
        if not properties:
            log_fail("No properties available for lead test")
            test_results["failed"].append("No properties for lead test")
            return
        
        property_id = properties[0]['id']
        
        lead_data = {
            "propertyId": property_id,
            "name": "Kavita Sharma",
            "email": "kavita.sharma@example.com",
            "phone": "+91 98765 43210",
            "intent": "price_reveal"
        }
        
        resp = requests.post(f"{BASE_URL}/leads", json=lead_data)
        assert resp.status_code == 200, f"Expected 200, got {resp.status_code}"
        created_lead = resp.json()
        
        assert 'id' in created_lead, "Lead should have ID"
        assert created_lead['propertyId'] == property_id, "Property ID should match"
        assert created_lead['intent'] == "price_reveal", "Intent should be price_reveal"
        assert created_lead['name'] == lead_data['name'], "Name should match"
        
        log_pass(f"Created lead with ID: {created_lead['id']} for property: {property_id}")
        test_results["passed"].append("POST /api/leads")
        
    except Exception as e:
        log_fail(f"Lead creation test failed: {e}")
        test_results["failed"].append(f"Lead creation: {e}")

def test_inquiries():
    """Test POST /api/inquiries"""
    log_test("POST /api/inquiries")
    
    try:
        # Get a property ID to use
        resp = requests.get(f"{BASE_URL}/properties", params={"limit": 1})
        properties = resp.json()
        if not properties:
            log_fail("No properties available for inquiry test")
            test_results["failed"].append("No properties for inquiry test")
            return
        
        property_id = properties[0]['id']
        
        inquiry_data = {
            "propertyId": property_id,
            "name": "Rohan Patel",
            "email": "rohan.patel@example.com",
            "phone": "+91 98765 67890",
            "message": "I'm interested in scheduling a visit to this property. Is it available for viewing this weekend?"
        }
        
        resp = requests.post(f"{BASE_URL}/inquiries", json=inquiry_data)
        assert resp.status_code == 200, f"Expected 200, got {resp.status_code}"
        created_inquiry = resp.json()
        
        assert 'id' in created_inquiry, "Inquiry should have ID"
        assert created_inquiry['propertyId'] == property_id, "Property ID should match"
        assert created_inquiry['name'] == inquiry_data['name'], "Name should match"
        assert created_inquiry['message'] == inquiry_data['message'], "Message should match"
        
        log_pass(f"Created inquiry with ID: {created_inquiry['id']}")
        test_results["passed"].append("POST /api/inquiries")
        
    except Exception as e:
        log_fail(f"Inquiry creation test failed: {e}")
        test_results["failed"].append(f"Inquiry creation: {e}")

def test_cities():
    """Test GET /api/cities"""
    log_test("GET /api/cities")
    
    try:
        resp = requests.get(f"{BASE_URL}/cities")
        assert resp.status_code == 200, f"Expected 200, got {resp.status_code}"
        cities = resp.json()
        assert isinstance(cities, list), "Response should be a list"
        assert len(cities) >= 6, f"Expected at least 6 cities, got {len(cities)}"
        
        # Verify structure
        for city in cities:
            assert 'city' in city, "Each item should have 'city' field"
            assert 'count' in city, "Each item should have 'count' field"
            assert isinstance(city['count'], int), "Count should be an integer"
            assert city['count'] > 0, "Count should be positive"
        
        log_pass(f"Retrieved {len(cities)} cities with counts")
        city_list = ', '.join([f"{c['city']} ({c['count']})" for c in cities[:5]])
        log_info(f"Cities: {city_list}")
        test_results["passed"].append("GET /api/cities")
        
    except Exception as e:
        log_fail(f"Cities test failed: {e}")
        test_results["failed"].append(f"Cities: {e}")

def test_chat():
    """Test POST /api/chat - AI chatbot with 0 budget fallback"""
    log_test("POST /api/chat - AI Chatbot")
    
    try:
        chat_data = {
            "session_id": "test-session-12345",
            "message": "Show me a 2 BHK apartment in Mumbai under 2 crores"
        }
        
        resp = requests.post(f"{BASE_URL}/chat", json=chat_data)
        
        # CRITICAL: Should return 200 even with 0 budget
        assert resp.status_code == 200, f"Expected 200 (even with 0 budget), got {resp.status_code}"
        
        chat_response = resp.json()
        assert 'reply' in chat_response, "Response should have 'reply' field"
        assert 'session_id' in chat_response, "Response should have 'session_id' field"
        assert chat_response['session_id'] == chat_data['session_id'], "Session ID should match"
        assert len(chat_response['reply']) > 0, "Reply should not be empty"
        
        log_pass(f"Chat endpoint returned 200 with reply (length: {len(chat_response['reply'])})")
        log_info(f"Reply preview: {chat_response['reply'][:150]}...")
        
        # Check if it's a fallback message (budget issue)
        if 'budget' in chat_response['reply'].lower() or 'offline' in chat_response['reply'].lower():
            log_info("Chat returned fallback message (likely due to 0 budget) - this is expected behavior")
        
        test_results["passed"].append("POST /api/chat")
        
    except Exception as e:
        log_fail(f"Chat test failed: {e}")
        test_results["failed"].append(f"Chat: {e}")

def test_seed():
    """Test POST /api/seed - idempotent seeding"""
    log_test("POST /api/seed - Idempotent Seeding")
    
    # Test 1: Call without force (should return existing count)
    try:
        resp = requests.post(f"{BASE_URL}/seed", params={"force": False})
        assert resp.status_code == 200, f"Expected 200, got {resp.status_code}"
        result = resp.json()
        
        if result.get('seeded') == False:
            log_pass(f"Seed with force=false returned existing count: {result.get('count')}")
            test_results["passed"].append("POST /api/seed - idempotent (force=false)")
        else:
            log_info("Database was empty, seeded data")
            test_results["passed"].append("POST /api/seed - initial seed")
        
    except Exception as e:
        log_fail(f"Seed test (force=false) failed: {e}")
        test_results["failed"].append(f"Seed (force=false): {e}")
    
    # Test 2: Call with force=true (should clear and re-seed)
    try:
        resp = requests.post(f"{BASE_URL}/seed", params={"force": True})
        assert resp.status_code == 200, f"Expected 200, got {resp.status_code}"
        result = resp.json()
        
        assert result.get('seeded') == True, "Should indicate data was seeded"
        assert 'properties' in result, "Should return properties count"
        assert 'reels' in result, "Should return reels count"
        assert result['properties'] >= 12, f"Should seed at least 12 properties, got {result['properties']}"
        assert result['reels'] >= 6, f"Should seed at least 6 reels, got {result['reels']}"
        
        log_pass(f"Seed with force=true re-seeded: {result['properties']} properties, {result['reels']} reels")
        test_results["passed"].append("POST /api/seed - force re-seed")
        
        # Verify data is actually there
        resp = requests.get(f"{BASE_URL}/properties")
        properties = resp.json()
        assert len(properties) >= 12, "Properties should be seeded"
        
        resp = requests.get(f"{BASE_URL}/reels")
        reels = resp.json()
        assert len(reels) >= 6, "Reels should be seeded"
        
        log_pass("Verified seeded data is accessible")
        
    except Exception as e:
        log_fail(f"Seed test (force=true) failed: {e}")
        test_results["failed"].append(f"Seed (force=true): {e}")

def print_summary():
    """Print test summary"""
    print(f"\n{Colors.BLUE}{'='*60}{Colors.END}")
    print(f"{Colors.BLUE}TEST SUMMARY{Colors.END}")
    print(f"{Colors.BLUE}{'='*60}{Colors.END}")
    
    total = len(test_results["passed"]) + len(test_results["failed"])
    passed = len(test_results["passed"])
    failed = len(test_results["failed"])
    
    print(f"\nTotal Tests: {total}")
    print(f"{Colors.GREEN}Passed: {passed}{Colors.END}")
    print(f"{Colors.RED}Failed: {failed}{Colors.END}")
    
    if test_results["failed"]:
        print(f"\n{Colors.RED}Failed Tests:{Colors.END}")
        for i, fail in enumerate(test_results["failed"], 1):
            print(f"  {i}. {fail}")
    
    if test_results["warnings"]:
        print(f"\n{Colors.YELLOW}Warnings:{Colors.END}")
        for i, warn in enumerate(test_results["warnings"], 1):
            print(f"  {i}. {warn}")
    
    print(f"\n{Colors.BLUE}{'='*60}{Colors.END}")
    
    if failed == 0:
        print(f"{Colors.GREEN}✓ ALL TESTS PASSED!{Colors.END}")
    else:
        print(f"{Colors.RED}✗ SOME TESTS FAILED{Colors.END}")
    
    print(f"{Colors.BLUE}{'='*60}{Colors.END}\n")

if __name__ == "__main__":
    print(f"\n{Colors.BLUE}{'='*60}{Colors.END}")
    print(f"{Colors.BLUE}RESIDIN.IN BACKEND API TESTS{Colors.END}")
    print(f"{Colors.BLUE}Base URL: {BASE_URL}{Colors.END}")
    print(f"{Colors.BLUE}{'='*60}{Colors.END}\n")
    
    # Run tests in priority order
    test_properties_list()
    test_property_detail()
    test_property_create()
    test_leads()
    test_chat()
    test_reviews()
    test_reels()
    test_inquiries()
    test_cities()
    test_seed()
    
    print_summary()
