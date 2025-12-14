# Chapter 3: Analysis (Use Case Model)

## 3.1 Identifying Actors and Use Cases using Textual Analysis

### 3.1.1 Actors Identification

Through textual analysis of the Art Marketplace Platform requirements and codebase, the following actors have been identified:

#### **Primary Actors:**

1. **Artist**
   - **Description:** A registered user who creates and sells artworks on the platform
   - **Characteristics:**
     - Must register with payment details (JazzCash account)
     - Can create, update, and delete their own artworks
     - Receives orders from buyers
     - Manages order status (pending → paid → delivered → completed)
     - Has access to artist-specific dashboard

2. **Buyer**
   - **Description:** A registered user who browses and purchases artworks
   - **Characteristics:**
     - Can browse all available artworks
     - Can place orders for artworks
     - Can leave reviews and ratings for purchased artworks
     - Can view their order history
     - Has access to buyer-specific dashboard

3. **Guest (Anonymous User)**
   - **Description:** An unauthenticated user who can browse the platform
   - **Characteristics:**
     - Can view the homepage and browse artworks
     - Can view artwork details
     - Can view reviews
     - Cannot place orders or leave reviews
     - Must register/login to access authenticated features

### 3.1.2 Use Cases Identification

Based on the system requirements and functionality analysis, the following use cases have been identified:

#### **Authentication Use Cases:**

1. **UC-01: Register Account**
   - **Actor:** Artist, Buyer
   - **Description:** A new user creates an account by providing personal information and selecting a role
   - **Preconditions:** User is not logged in
   - **Postconditions:** User account is created, user is logged in

2. **UC-02: Login**
   - **Actor:** Artist, Buyer
   - **Description:** An existing user authenticates using email and password
   - **Preconditions:** User has a registered account
   - **Postconditions:** User is authenticated and redirected to dashboard

3. **UC-03: Logout**
   - **Actor:** Artist, Buyer
   - **Description:** Authenticated user logs out of the system
   - **Preconditions:** User is logged in
   - **Postconditions:** User session is terminated, user is redirected to homepage

#### **Artwork Management Use Cases:**

4. **UC-04: Browse Artworks**
   - **Actor:** Guest, Buyer, Artist
   - **Description:** User views a list of all available artworks on the homepage
   - **Preconditions:** None
   - **Postconditions:** Artwork gallery is displayed

5. **UC-05: View Artwork Details**
   - **Actor:** Guest, Buyer, Artist
   - **Description:** User views detailed information about a specific artwork including image, description, price, and artist information
   - **Preconditions:** Artwork exists in the system
   - **Postconditions:** Artwork details page is displayed

6. **UC-06: Create Artwork**
   - **Actor:** Artist
   - **Description:** Artist uploads a new artwork with title, description, price, and image
   - **Preconditions:** User is authenticated as Artist
   - **Postconditions:** New artwork is created and visible in the gallery

7. **UC-07: Update Artwork**
   - **Actor:** Artist
   - **Description:** Artist modifies details (title, description, price) of their existing artwork
   - **Preconditions:** User is authenticated as Artist, artwork exists and belongs to the artist
   - **Postconditions:** Artwork information is updated

8. **UC-08: Delete Artwork**
   - **Actor:** Artist
   - **Description:** Artist removes their artwork from the platform
   - **Preconditions:** User is authenticated as Artist, artwork exists and belongs to the artist
   - **Postconditions:** Artwork is removed from the system

9. **UC-09: View Own Artworks**
   - **Actor:** Artist
   - **Description:** Artist views a list of all artworks they have created
   - **Preconditions:** User is authenticated as Artist
   - **Postconditions:** Artist's artwork list is displayed

#### **Order Management Use Cases:**

10. **UC-10: Create Order**
    - **Actor:** Buyer
    - **Description:** Buyer places an order for an artwork, creating a purchase request
    - **Preconditions:** User is authenticated as Buyer, artwork exists
    - **Postconditions:** Order is created with status "pending", buyer receives payment instructions

11. **UC-11: View Orders (Buyer)**
    - **Actor:** Buyer
    - **Description:** Buyer views their order history with status and payment information
    - **Preconditions:** User is authenticated as Buyer
    - **Postconditions:** Buyer's order list is displayed

12. **UC-12: View Orders (Artist)**
    - **Actor:** Artist
    - **Description:** Artist views all orders received for their artworks
    - **Preconditions:** User is authenticated as Artist
    - **Postconditions:** Artist's order list is displayed

13. **UC-13: Update Order Status**
    - **Actor:** Artist
    - **Description:** Artist updates the status of an order (pending → paid → delivered → completed)
    - **Preconditions:** User is authenticated as Artist, order exists for artist's artwork
    - **Postconditions:** Order status is updated

#### **Review Management Use Cases:**

14. **UC-14: Add Review**
    - **Actor:** Buyer
    - **Description:** Buyer submits a review with rating (1-5) and optional comment for an artwork
    - **Preconditions:** User is authenticated as Buyer
    - **Postconditions:** Review is added and visible on artwork details page

15. **UC-15: View Reviews**
    - **Actor:** Guest, Buyer, Artist
    - **Description:** User views all reviews and ratings for a specific artwork
    - **Preconditions:** Artwork exists
    - **Postconditions:** Reviews list is displayed

#### **Dashboard Use Cases:**

16. **UC-16: View Dashboard**
    - **Actor:** Artist, Buyer
    - **Description:** Authenticated user accesses their role-specific dashboard
    - **Preconditions:** User is authenticated
    - **Postconditions:** Role-appropriate dashboard is displayed
    - **Note:** Artist dashboard shows artworks and orders; Buyer dashboard shows orders

---

## 3.2 Forming Use Case Diagram with Candidate and Use Cases

### 3.2.1 Use Case Diagram Description

The use case diagram for the Art Marketplace Platform consists of three actors and sixteen use cases organized into functional groups:

```
┌─────────────────────────────────────────────────────────────────┐
│                    ART MARKETPLACE PLATFORM                      │
│                                                                   │
│  ┌──────────────────┐  ┌──────────────────┐  ┌─────────────────┐ │
│  │   AUTHENTICATION │  │ ARTWORK MANAGEMENT│ │ ORDER MANAGEMENT │ │
│  │                  │  │                  │ │                  │ │
│  │ UC-01 Register   │  │ UC-04 Browse     │ │ UC-10 Create     │ │
│  │ UC-02 Login      │  │ UC-05 View       │ │     Order        │ │
│  │ UC-03 Logout     │  │     Details      │ │ UC-11 View Orders│ │
│  │                  │  │ UC-06 Create     │ │     (Buyer)      │ │
│  │                  │  │ UC-07 Update     │ │ UC-12 View Orders│ │
│  │                  │  │ UC-08 Delete     │ │     (Artist)     │ │
│  │                  │  │ UC-09 View Own   │ │ UC-13 Update     │ │
│  │                  │  │                  │ │     Status       │ │
│  └──────────────────┘  └──────────────────┘ └─────────────────┘ │
│                                                                   │
│  ┌──────────────────┐  ┌──────────────────┐                      │
│  │ REVIEW MANAGEMENT │  │    DASHBOARD     │                      │
│  │                  │  │                  │                      │
│  │ UC-14 Add Review │  │ UC-16 View       │                      │
│  │ UC-15 View       │  │     Dashboard    │                      │
│  │     Reviews      │  │                  │                      │
│  └──────────────────┘  └──────────────────┘                      │
└─────────────────────────────────────────────────────────────────┘
```

### 3.2.2 Actor-Use Case Relationships

#### **Artist Actor:**
- **Inherits from:** User (authenticated)
- **Direct Use Cases:**
  - UC-01: Register Account
  - UC-02: Login
  - UC-03: Logout
  - UC-04: Browse Artworks
  - UC-05: View Artwork Details
  - UC-06: Create Artwork
  - UC-07: Update Artwork
  - UC-08: Delete Artwork
  - UC-09: View Own Artworks
  - UC-12: View Orders (Artist)
  - UC-13: Update Order Status
  - UC-15: View Reviews
  - UC-16: View Dashboard

#### **Buyer Actor:**
- **Inherits from:** User (authenticated)
- **Direct Use Cases:**
  - UC-01: Register Account
  - UC-02: Login
  - UC-03: Logout
  - UC-04: Browse Artworks
  - UC-05: View Artwork Details
  - UC-10: Create Order
  - UC-11: View Orders (Buyer)
  - UC-14: Add Review
  - UC-15: View Reviews
  - UC-16: View Dashboard

#### **Guest Actor:**
- **Direct Use Cases:**
  - UC-04: Browse Artworks
  - UC-05: View Artwork Details
  - UC-15: View Reviews

### 3.2.3 Use Case Dependencies

**Include Relationships:**
- UC-05 (View Artwork Details) **includes** UC-15 (View Reviews)
- UC-10 (Create Order) **includes** UC-05 (View Artwork Details)
- UC-14 (Add Review) **includes** UC-05 (View Artwork Details)
- UC-16 (View Dashboard) **includes** UC-09 (View Own Artworks) for Artists
- UC-16 (View Dashboard) **includes** UC-11 (View Orders) for Buyers

**Extend Relationships:**
- UC-05 (View Artwork Details) **extends** UC-04 (Browse Artworks) - when user clicks on artwork from gallery
- UC-10 (Create Order) **extends** UC-05 (View Artwork Details) - Buy Now button appears for buyers

**Generalization:**
- Artist and Buyer **generalize** to Authenticated User
- Authenticated User **generalizes** Guest (inherits browsing capabilities)

---

## 3.3 Describe the Events Flow for Use Cases

### 3.3.1 UC-01: Register Account

**Actor:** Artist, Buyer

**Main Success Scenario:**
1. User navigates to registration page
2. System displays registration form with fields: Name, Email, Password, Role (Artist/Buyer)
3. User selects role (Artist or Buyer)
4. If Artist role selected, system displays payment details field
5. User fills in all required fields
6. User submits registration form
7. System validates input:
   - All fields are required
   - Email must be unique
   - If Artist, payment details are required
8. System hashes password using bcrypt (10 salt rounds)
9. System creates new user record in database
10. System generates JWT token (expires in 1 day)
11. System stores token and user info in browser LocalStorage
12. System redirects user to dashboard
13. Use case ends successfully

**Alternative Flows:**

**3a. Email Already Exists:**
3a.1. System detects duplicate email
3a.2. System returns error message: "Email already exists"
3a.3. User corrects email and resubmits
3a.4. Flow continues from step 7

**3b. Missing Required Fields:**
3b.1. System detects missing required field
3b.2. System returns error: "All fields are required"
3b.3. User fills missing fields and resubmits
3b.3. Flow continues from step 7

**3c. Artist Missing Payment Details:**
3c.1. User selects Artist role but doesn't provide payment details
3c.2. System returns error: "Payment details are required for artists"
3c.3. User provides payment details and resubmits
3c.4. Flow continues from step 7

**Exception Flows:**

**E1. Server Error:**
E1.1. Database connection fails
E1.2. System logs error
E1.3. System returns generic error: "Server Error"
E1.4. Use case terminates

---

### 3.3.2 UC-02: Login

**Actor:** Artist, Buyer

**Main Success Scenario:**
1. User navigates to login page
2. System displays login form with Email and Password fields
3. User enters email and password
4. User submits login form
5. System validates credentials:
   - Checks if email exists in database
   - Compares provided password with hashed password using bcrypt
6. If credentials are valid, system generates JWT token
7. System stores token and user info in browser LocalStorage
8. System redirects user to dashboard
9. Use case ends successfully

**Alternative Flows:**

**3a. Invalid Credentials:**
3a.1. System detects invalid email or password
3a.2. System returns error: "Invalid credentials"
3a.3. User re-enters credentials and resubmits
3a.4. Flow continues from step 5

**Exception Flows:**

**E1. Server Error:**
E1.1. Database query fails
E1.2. System logs error
E1.3. System returns generic error: "Server Error"
E1.4. Use case terminates

---

### 3.3.3 UC-06: Create Artwork

**Actor:** Artist

**Main Success Scenario:**
1. Artist navigates to dashboard
2. Artist clicks "Add New Artwork" button
3. System displays artwork creation modal/form
4. Artist fills in artwork details:
   - Title (required)
   - Description (optional)
   - Price (required, decimal)
   - Image file (required, JPEG/PNG)
5. Artist selects image file from local device
6. Artist submits form
7. System validates input:
   - Title and price are required
   - Image file is provided
   - Image type is JPEG or PNG (validated by MIME type and extension)
   - Price is a valid decimal number
8. System uploads image file to server:
   - Generates unique filename using timestamp
   - Stores file in `uploads/` directory
   - Creates image URL path
9. System creates artwork record in database:
   - Associates artwork with artist_id
   - Stores title, description, price, image_url
10. System returns success response
11. System refreshes dashboard to show new artwork
12. Use case ends successfully

**Alternative Flows:**

**4a. Missing Required Fields:**
4a.1. Artist submits form without title or price
4a.2. System returns error: "Title, price, and image are required"
4a.3. Artist fills missing fields and resubmits
4a.4. Flow continues from step 7

**4b. Invalid Image Format:**
4b.1. Artist uploads non-image file or unsupported format
4b.2. System validates file type and returns error: "Images only (jpg/png)!"
4b.3. Artist selects valid image file and resubmits
4b.4. Flow continues from step 7

**Exception Flows:**

**E1. File Upload Error:**
E1.1. File system write fails
E1.2. System logs error
E1.3. System returns error: "Server Error"
E1.4. Use case terminates

**E2. Database Error:**
E2.1. Database insert fails
E2.2. System logs error
E2.3. System returns error: "Server Error"
E2.4. Use case terminates

---

### 3.3.4 UC-10: Create Order

**Actor:** Buyer

**Main Success Scenario:**
1. Buyer browses artworks on homepage or artwork details page
2. Buyer clicks on an artwork to view details
3. System displays artwork details page with "Buy Now" button
4. Buyer clicks "Buy Now" button
5. System checks if buyer is authenticated
6. System displays confirmation dialog with artwork details and price
7. Buyer confirms purchase
8. System validates:
   - Buyer is authenticated
   - Artwork exists
   - Buyer has permission (role = 'buyer')
9. System creates order record in database:
   - Sets buyer_id to current user
   - Sets artwork_id to selected artwork
   - Sets status to 'pending'
   - Records timestamp
10. System retrieves artist payment details from artwork
11. System displays success message with:
    - Order ID
    - Artwork details
    - Artist name and JazzCash payment details
    - Payment instructions
12. System redirects buyer to dashboard
13. Use case ends successfully

**Alternative Flows:**

**5a. User Not Authenticated:**
5a.1. System detects no authentication token
5a.2. System displays message: "Login to buy"
5a.3. System redirects to login page
5a.4. After login, buyer can return to artwork and purchase
5a.5. Flow continues from step 4

**7a. Buyer Cancels Purchase:**
7a.1. Buyer clicks "Cancel" in confirmation dialog
7a.2. System closes dialog
7a.3. Buyer remains on artwork details page
7a.4. Use case terminates

**8a. Artwork Not Found:**
8a.1. System cannot find artwork in database
8a.2. System returns error: "Artwork not found"
8a.3. System redirects to homepage
8a.4. Use case terminates

**8b. Artist Has No Payment Details:**
8b.1. System detects artist has no payment details configured
8b.2. System displays error: "This artist has not set up payment details"
8b.3. Use case terminates

**Exception Flows:**

**E1. Database Error:**
E1.1. Order creation fails
E1.2. System logs error
E1.3. System returns error: "Server Error"
E1.4. Use case terminates

---

### 3.3.5 UC-13: Update Order Status

**Actor:** Artist

**Main Success Scenario:**
1. Artist navigates to Orders page
2. System displays list of orders for artist's artworks
3. Artist views order with status "pending"
4. Artist receives payment from buyer via JazzCash
5. Artist clicks "Confirm Payment Received" button
6. System displays confirmation dialog
7. Artist confirms payment received
8. System validates:
   - Artist is authenticated
   - Order exists
   - Order belongs to artist's artwork
   - Current status allows transition to "paid"
9. System updates order status to "paid" in database
10. System refreshes orders list
11. System displays success message: "Payment confirmed! Order status updated to PAID"
12. Use case ends successfully

**Alternative Flows:**

**Status Transition: Paid → Delivered**
5a.1. Artist clicks "Mark as Delivered" button for paid order
5a.2. System displays confirmation dialog
5a.3. Artist confirms delivery
5a.4. System updates status to "delivered"
5a.5. Flow continues from step 10

**Status Transition: Delivered → Completed**
5b.1. Artist clicks "Mark as Completed" button for delivered order
5b.2. System displays confirmation dialog
5b.3. Artist confirms completion
5b.4. System updates status to "completed"
5b.5. Flow continues from step 10

**7a. Artist Cancels Action:**
7a.1. Artist clicks "Cancel" in confirmation dialog
7a.2. System closes dialog
7a.3. Order status remains unchanged
7a.4. Use case terminates

**8a. Invalid Status Transition:**
8a.1. System detects invalid status transition (e.g., pending → completed)
8a.2. System returns error: "Invalid status"
8a.3. Use case terminates

**8b. Unauthorized Access:**
8b.1. System detects order does not belong to artist's artwork
8b.2. System returns error: "Not authorized to update this order"
8b.3. Use case terminates

**Exception Flows:**

**E1. Database Error:**
E1.1. Status update fails
E1.2. System logs error
E1.3. System returns error: "Server Error"
E1.4. Use case terminates

---

### 3.3.6 UC-14: Add Review

**Actor:** Buyer

**Main Success Scenario:**
1. Buyer views artwork details page
2. System displays review section with form (if buyer is authenticated)
3. Buyer fills review form:
   - Rating (1-5 stars, required)
   - Comment (optional text)
4. Buyer submits review
5. System validates:
   - Buyer is authenticated
   - Artwork exists
   - Rating is between 1 and 5
6. System creates review record in database:
   - Associates review with artwork_id
   - Associates review with reviewer_id (buyer)
   - Stores rating and comment
   - Records timestamp
7. System refreshes reviews section to display new review
8. Use case ends successfully

**Alternative Flows:**

**2a. User Not Authenticated:**
2a.1. System detects no authentication
2a.2. System displays message: "Please login to leave a review"
2a.3. Review form is hidden
2a.4. Use case terminates

**3a. Missing Rating:**
3a.1. Buyer submits form without rating
3a.2. System returns error: "Artwork ID and rating are required"
3a.3. Buyer selects rating and resubmits
3a.4. Flow continues from step 5

**Exception Flows:**

**E1. Database Error:**
E1.1. Review creation fails
E1.2. System logs error
E1.3. System returns error: "Server Error"
E1.4. Use case terminates

---

### 3.3.7 UC-16: View Dashboard

**Actor:** Artist, Buyer

**Main Success Scenario:**

**For Artist:**
1. Artist logs into system
2. System checks user role (artist)
3. System displays artist dashboard with:
   - Welcome message with artist name
   - "Add New Artwork" button
   - List of artist's artworks (title, image, price, description)
   - Actions: View, Delete for each artwork
4. Artist can click "Add New Artwork" to create new artwork
5. Artist can click artwork to view details
6. Artist can delete their artworks
7. Use case ends successfully

**For Buyer:**
1. Buyer logs into system
2. System checks user role (buyer)
3. System displays buyer dashboard with:
   - Welcome message with buyer name
   - List of buyer's orders:
     - Order ID
     - Artwork title and image
     - Price
     - Status (color-coded badge)
     - Date
     - Payment instructions (for pending orders)
4. Buyer can click artwork to view details
5. Buyer can see payment instructions for pending orders
6. Use case ends successfully

**Alternative Flows:**

**1a. User Not Authenticated:**
1a.1. System detects no authentication token
1a.2. System redirects to login page
1a.3. After login, flow continues from step 1

**3a. No Artworks (Artist):**
3a.1. Artist has no artworks yet
3a.2. System displays message: "No artworks found"
3a.3. System displays "Add New Artwork" button
3a.4. Flow continues from step 4

**3b. No Orders (Buyer):**
3b.1. Buyer has no orders yet
3b.2. System displays message: "No orders yet. Browse Artworks"
3b.3. System provides link to homepage
3b.4. Use case ends

**Exception Flows:**

**E1. API Error:**
E1.1. Failed to fetch artworks/orders from API
E1.2. System displays error message
E1.3. Use case terminates

---

## 3.4 Use Case Summary Table

| UC ID | Use Case Name | Actor(s) | Priority | Complexity |
|-------|--------------|----------|----------|------------|
| UC-01 | Register Account | Artist, Buyer | High | Medium |
| UC-02 | Login | Artist, Buyer | High | Low |
| UC-03 | Logout | Artist, Buyer | Medium | Low |
| UC-04 | Browse Artworks | Guest, Buyer, Artist | High | Low |
| UC-05 | View Artwork Details | Guest, Buyer, Artist | High | Low |
| UC-06 | Create Artwork | Artist | High | Medium |
| UC-07 | Update Artwork | Artist | Medium | Medium |
| UC-08 | Delete Artwork | Artist | Medium | Low |
| UC-09 | View Own Artworks | Artist | Medium | Low |
| UC-10 | Create Order | Buyer | High | Medium |
| UC-11 | View Orders (Buyer) | Buyer | High | Low |
| UC-12 | View Orders (Artist) | Artist | High | Low |
| UC-13 | Update Order Status | Artist | High | Medium |
| UC-14 | Add Review | Buyer | Medium | Low |
| UC-15 | View Reviews | Guest, Buyer, Artist | Medium | Low |
| UC-16 | View Dashboard | Artist, Buyer | High | Medium |

---

## 3.5 Use Case Dependencies and Relationships

### 3.5.1 Dependency Matrix

| Use Case | Depends On | Type |
|----------|-----------|------|
| UC-05 | UC-04 | Extends |
| UC-10 | UC-05 | Includes |
| UC-14 | UC-05 | Includes |
| UC-16 (Artist) | UC-09 | Includes |
| UC-16 (Buyer) | UC-11 | Includes |
| UC-13 | UC-12 | Includes |
| UC-07 | UC-09 | Includes |
| UC-08 | UC-09 | Includes |

### 3.5.2 Actor Hierarchy

```
                    User (Abstract)
                   /              \
            Authenticated        Guest
            /          \
        Artist        Buyer
```

**Inheritance:**
- Artist and Buyer inherit all capabilities of Authenticated User
- Authenticated User inherits browsing capabilities from Guest
- Guest has limited access (browse only)

---

This completes the Use Case Analysis for the Art Marketplace Platform. The identified actors, use cases, and event flows provide a comprehensive foundation for system design and implementation.

