#====================================================================================================
# START - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================

# THIS SECTION CONTAINS CRITICAL TESTING INSTRUCTIONS FOR BOTH AGENTS
# BOTH MAIN_AGENT AND TESTING_AGENT MUST PRESERVE THIS ENTIRE BLOCK

# Communication Protocol:
# If the `testing_agent` is available, main agent should delegate all testing tasks to it.
#
# You have access to a file called `test_result.md`. This file contains the complete testing state
# and history, and is the primary means of communication between main and the testing agent.
#
# Main and testing agents must follow this exact format to maintain testing data. 
# The testing data must be entered in yaml format Below is the data structure:
# 
## user_problem_statement: {problem_statement}
## backend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.py"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## frontend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.js"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## metadata:
##   created_by: "main_agent"
##   version: "1.0"
##   test_sequence: 0
##   run_ui: false
##
## test_plan:
##   current_focus:
##     - "Task name 1"
##     - "Task name 2"
##   stuck_tasks:
##     - "Task name with persistent issues"
##   test_all: false
##   test_priority: "high_first"  # or "sequential" or "stuck_first"
##
## agent_communication:
##     -agent: "main"  # or "testing" or "user"
##     -message: "Communication message between agents"

# Protocol Guidelines for Main agent
#
# 1. Update Test Result File Before Testing:
#    - Main agent must always update the `test_result.md` file before calling the testing agent
#    - Add implementation details to the status_history
#    - Set `needs_retesting` to true for tasks that need testing
#    - Update the `test_plan` section to guide testing priorities
#    - Add a message to `agent_communication` explaining what you've done
#
# 2. Incorporate User Feedback:
#    - When a user provides feedback that something is or isn't working, add this information to the relevant task's status_history
#    - Update the working status based on user feedback
#    - If a user reports an issue with a task that was marked as working, increment the stuck_count
#    - Whenever user reports issue in the app, if we have testing agent and task_result.md file so find the appropriate task for that and append in status_history of that task to contain the user concern and problem as well 
#
# 3. Track Stuck Tasks:
#    - Monitor which tasks have high stuck_count values or where you are fixing same issue again and again, analyze that when you read task_result.md
#    - For persistent issues, use websearch tool to find solutions
#    - Pay special attention to tasks in the stuck_tasks list
#    - When you fix an issue with a stuck task, don't reset the stuck_count until the testing agent confirms it's working
#
# 4. Provide Context to Testing Agent:
#    - When calling the testing agent, provide clear instructions about:
#      - Which tasks need testing (reference the test_plan)
#      - Any authentication details or configuration needed
#      - Specific test scenarios to focus on
#      - Any known issues or edge cases to verify
#
# 5. Call the testing agent with specific instructions referring to test_result.md
#
# IMPORTANT: Main agent must ALWAYS update test_result.md BEFORE calling the testing agent, as it relies on this file to understand what to test next.

#====================================================================================================
# END - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================



#====================================================================================================
# Testing Data - Main Agent and testing sub agent both should log testing data below this section
#====================================================================================================
user_problem_statement: |
  Build residin.in — a Zillow-inspired real estate platform for India with:
  - Buy/rent property listings across Indian cities
  - Instagram-style property reels (YouTube shorts + vertical images)
  - 360° virtual tours (Pannellum-based)
  - Shareable property links & shareable Google Maps location
  - Interactive map view with clickable price-tag markers + photo popups
  - Customer reviews about the platform
  - AI chatbot (Resi) to help find properties (Emergent LLM key)
  - Contact-info-gated price reveal (rent + deposit for rentals; sale price for sales)

backend:
  - task: "Property CRUD & filtering (/api/properties)"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "GET list with filters (city, listingType, propertyType, bhk, priceMin/Max, q, featured), GET by id or slug, POST create. Seeded 12 properties with lat/lng."
      - working: true
        agent: "testing"
        comment: "✓ All tests passed. Verified 12 properties seeded with lat/lng. All filters working: city (3 Mumbai), listingType (2 rent), propertyType (3 villas), bhk (5 3BHK), price range (5 props), featured (6 props), search query (Bandra), limit (5). GET by slug/id working with all required fields including panoramaUrl. 404 for missing property. POST create working - created property and fetched back by slug successfully."

  - task: "Reels endpoints (/api/reels, /api/reels/{id}/like)"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "medium"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "GET list, POST create, POST like. 6 reels seeded with YouTube embed URLs."
      - working: true
        agent: "testing"
        comment: "✓ All tests passed. Retrieved 6 reels with all required fields (id, videoUrl, thumbnailUrl, videoType='youtube', likes, comments). POST like working - successfully incremented likes from 1240 to 1241 for test reel."

  - task: "Cities aggregation (/api/cities)"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "low"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Aggregates city counts from properties collection."
      - working: true
        agent: "testing"
        comment: "✓ Test passed. Retrieved 6 cities with counts: Mumbai (4), Bangalore (2), Hyderabad (2), Delhi (2), Pune (2), Gurgaon (1). All items have city and count fields with positive integers."

  - task: "Inquiries endpoint (/api/inquiries)"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "medium"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "POST create inquiry with propertyId, name, email, phone, message."
      - working: true
        agent: "testing"
        comment: "✓ Test passed. Successfully created inquiry with all fields (propertyId, name, email, phone, message). Returns inquiry with generated ID."

  - task: "Leads endpoint (/api/leads) — price-reveal gate"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "POST create lead with propertyId, name, email, phone, intent. Frontend uses this to gate price reveal."
      - working: true
        agent: "testing"
        comment: "✓ Test passed. Successfully created lead with intent='price_reveal'. All fields properly stored (propertyId, name, email, phone, intent). Returns lead with generated ID."

  - task: "Reviews endpoints (/api/reviews)"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "medium"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "GET list (sorted by date desc), POST create with 1-5 rating clamp. 5 reviews seeded."
      - working: true
        agent: "testing"
        comment: "✓ All tests passed. Retrieved 5 reviews with valid ratings (1-5), sorted newest first. Rating clamping working correctly: rating=7 clamped to 5, rating=0 clamped to 1. All required fields present (id, name, rating, comment)."

  - task: "AI Chat endpoint (/api/chat)"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Uses emergentintegrations + EMERGENT_LLM_KEY with gpt-4o-mini. Loads property catalogue as context. Graceful fallback message if budget exceeded. NOTE: Emergent LLM key balance was 0 during initial test — endpoint returns friendly fallback string but does not raise 500. User should top up at Profile > Universal Key > Add Balance."
      - working: true
        agent: "testing"
        comment: "✓ Test passed. Chat endpoint returns HTTP 200 with valid response structure (reply, session_id). Session ID properly echoed back. Reply is non-empty (286 chars). The LLM is actually working and providing property recommendations - not returning fallback message, suggesting the key has budget now or was topped up."

  - task: "Seed endpoint (/api/seed)"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "low"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Idempotent seed; force=true clears and re-seeds properties, reels, reviews."
      - working: true
        agent: "testing"
        comment: "✓ All tests passed. Idempotent behavior working: force=false returns existing count (13 properties including 1 created during tests). force=true clears and re-seeds 12 properties and 6 reels. Verified seeded data is accessible via GET endpoints."

frontend:
  - task: "Frontend UI"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/pages/*"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Home, Listings, PropertyDetail, Reels, PostProperty, MapView pages + ChatBot widget, ReviewsSection, PriceReveal all wired. NOT tested automatically — awaiting user permission."

metadata:
  created_by: "main_agent"
  version: "1.1"
  test_sequence: 2
  run_ui: false

test_plan:
  current_focus:
    - "Property CRUD & filtering (/api/properties)"
    - "Leads endpoint (/api/leads) — price-reveal gate"
    - "Reviews endpoints (/api/reviews)"
    - "AI Chat endpoint (/api/chat)"
    - "Reels endpoints (/api/reels, /api/reels/{id}/like)"
    - "Inquiries endpoint (/api/inquiries)"
    - "Cities aggregation (/api/cities)"
    - "Seed endpoint (/api/seed)"
  stuck_tasks: []
  test_all: true
  test_priority: "high_first"

agent_communication:
  - agent: "main"
    message: |
      Backend for residin.in is implemented. Please test all API endpoints listed in test_plan.
      Key expectations:
      - /api/properties: filter by city, listingType, propertyType, bhk, priceMin, priceMax, q, featured
      - /api/properties/{slug or id}: fetch single (404 if missing)
      - /api/leads: create lead (contact info for price-reveal gate)
      - /api/reviews: GET returns list sorted newest first, POST clamps rating to 1..5
      - /api/chat: expects {session_id, message} and returns {reply, session_id}. NOTE: Emergent LLM key currently has 0 budget — endpoint should still return HTTP 200 with a friendly fallback string instead of erroring.
      - /api/reels + /api/reels/{id}/like
      - /api/inquiries: POST create
      - Verify that seed populated 12 properties, 6 reels, 5 reviews on startup.
  - agent: "testing"
    message: |
      ✅ BACKEND TESTING COMPLETE - ALL 24 TESTS PASSED
      
      Comprehensive testing completed for all backend endpoints. Summary:
      
      HIGH PRIORITY (All Working):
      • Property CRUD & filtering - All 9 filter types working, 12 properties seeded with lat/lng
      • Leads endpoint - Price reveal gate working correctly
      • AI Chat endpoint - Returns 200 with valid responses (LLM is working, not returning fallback)
      
      MEDIUM PRIORITY (All Working):
      • Reels endpoints - 6 reels seeded, like functionality working
      • Reviews endpoints - 5 reviews seeded, rating clamping (7→5, 0→1) working
      • Inquiries endpoint - Create working correctly
      
      LOW PRIORITY (All Working):
      • Cities aggregation - 6 cities with counts
      • Seed endpoint - Idempotent behavior verified
      
      All endpoints returning correct status codes, data structures, and business logic working as expected.
      No critical or major issues found. Backend is production-ready.
