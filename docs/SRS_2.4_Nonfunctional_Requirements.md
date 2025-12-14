## 2.4. Other Nonfunctional Requirements

### 2.4.1. Performance Requirements

**Response Time:**
- API endpoints shall respond within 2 seconds under normal load conditions
- Database queries shall execute within 500ms for standard operations
- Image uploads shall complete within 5 seconds for files up to 5MB
- Page load time for frontend pages shall not exceed 3 seconds

**Throughput:**
- The system shall support a minimum of 50 concurrent users
- The system shall handle at least 100 API requests per minute
- Database connection pooling shall manage up to 20 concurrent database connections

**Resource Utilization:**
- Server memory usage shall not exceed 80% of available RAM
- CPU utilization shall remain below 70% under normal load
- Database storage shall efficiently manage artwork images and metadata

**Scalability:**
- The system architecture shall support horizontal scaling of backend services
- Database queries use parameterized statements to prevent SQL injection and optimize performance
- Static file serving for images uses efficient file system storage

### 2.4.2. Security Requirements

**Authentication:**
- All user passwords shall be hashed using bcrypt with a salt factor of 10 rounds
- JWT tokens shall expire after 24 hours (1 day)
- Authentication tokens shall be stored securely in browser LocalStorage
- Invalid authentication attempts shall return generic error messages to prevent user enumeration

**Authorization:**
- Role-based access control (RBAC) shall enforce permissions for Artists and Buyers
- Artists can only create, update, and delete their own artworks
- Buyers can only create orders and reviews
- Artists can only update order status for orders related to their artworks
- Unauthorized access attempts shall return HTTP 403 (Forbidden) status

**Data Protection:**
- Sensitive user data (passwords, payment details) shall not be exposed in API responses
- SQL injection prevention through parameterized queries using PostgreSQL parameter binding ($1, $2, etc.)
- File upload validation shall restrict file types to JPEG, JPG, and PNG only
- File uploads shall be validated by both MIME type and file extension
- Uploaded files shall be stored with timestamp-based unique filenames to prevent overwrites

**Input Validation:**
- All user inputs shall be validated on both client and server side
- Email addresses shall be unique in the database
- Required fields shall be validated before processing (name, email, password, role)
- Payment details shall be required for Artist role registration
- Rating values shall be constrained between 1 and 5 (database CHECK constraint)
- Order status values shall be validated against allowed statuses (pending, paid, delivered, completed, cancelled)

**Network Security:**
- CORS (Cross-Origin Resource Sharing) shall be configured to control cross-origin requests
- HTTP requests shall use appropriate headers (Content-Type, Authorization)
- Error messages shall not expose sensitive system information to clients

### 2.4.3. Reliability and Availability Requirements

**System Availability:**
- The system shall maintain 95% uptime during operational hours
- Database connections shall use connection pooling to ensure reliable database access
- Error handling middleware shall catch and handle all unhandled exceptions

**Error Handling:**
- All API endpoints shall implement try-catch error handling
- Database errors shall be caught and return appropriate HTTP status codes
- Client-side errors shall display user-friendly error messages
- Server errors shall be logged using console.error for debugging
- HTTP status codes shall be used appropriately:
  - 200: Successful request
  - 201: Resource created successfully
  - 400: Bad request (validation errors)
  - 401: Unauthorized (authentication required)
  - 403: Forbidden (insufficient permissions)
  - 404: Resource not found
  - 500: Internal server error

**Data Integrity:**
- Database foreign key constraints shall ensure referential integrity
- Cascade delete shall be implemented for related records (users → artworks → orders/reviews)
- Database transactions shall maintain ACID properties
- Unique constraints on email addresses shall prevent duplicate registrations

**Recovery:**
- Database schema can be recreated using provided SQL scripts
- Seed data scripts allow for database restoration and testing
- Application logs shall assist in troubleshooting and recovery

### 2.4.4. Usability Requirements

**User Interface:**
- The interface shall be responsive and work on desktop, tablet, and mobile devices
- Bootstrap 5 framework shall ensure consistent UI components across browsers
- Navigation shall dynamically update based on user authentication status
- Forms shall provide clear validation feedback to users
- Error messages shall be displayed in user-friendly language

**User Experience:**
- Role-based dashboards shall provide relevant information for each user type
- Artwork gallery shall display images in an organized grid layout
- Order status shall be displayed with color-coded badges for quick recognition
- Payment instructions shall be clearly displayed for pending orders
- Confirmation dialogs shall prevent accidental deletions

**Accessibility:**
- HTML semantic elements shall be used for proper document structure
- Images shall include alt text attributes
- Forms shall include proper labels for form fields
- Color contrast shall meet minimum accessibility standards (via Bootstrap defaults)

**Learning Curve:**
- The system shall be intuitive for users with basic web browsing experience
- No specialized training shall be required for basic operations
- Help text and instructions shall be provided where necessary

### 2.4.5. Maintainability Requirements

**Code Organization:**
- Backend code shall follow MVC (Model-View-Controller) architecture pattern
- Controllers, models, routes, and middleware shall be separated into distinct modules
- Frontend code shall be organized into separate JavaScript files by functionality
- CSS styles shall be centralized in a single stylesheet file

**Code Quality:**
- Code shall follow consistent naming conventions (camelCase for JavaScript)
- Error handling shall be consistent across all modules
- Database queries shall use parameterized statements for security and maintainability
- Comments shall be included where necessary for complex logic

**Documentation:**
- API endpoints shall be documented in Postman collection
- README file shall provide setup and usage instructions
- Database schema shall be documented in SQL files
- Code structure shall be self-documenting through clear naming

**Extensibility:**
- Modular architecture shall allow for easy addition of new features
- Route handlers shall be separated from business logic
- Middleware functions shall be reusable across different routes
- Database models shall be easily extensible for new fields

### 2.4.6. Portability Requirements

**Platform Independence:**
- Backend shall run on any operating system supporting Node.js (Windows, Linux, macOS)
- Frontend shall work on any modern web browser (Chrome, Firefox, Edge, Safari)
- Database shall use PostgreSQL, which is cross-platform compatible

**Deployment:**
- Environment variables shall be used for configuration (port, database URL, JWT secret)
- No hardcoded paths or URLs shall exist in production code
- Static file paths shall be relative or configurable
- Application shall be deployable without modification to different environments

**Dependencies:**
- All dependencies shall be managed through package.json (npm)
- Version numbers shall be specified to ensure consistent deployments
- No system-level dependencies beyond Node.js and PostgreSQL

### 2.4.7. Compliance Requirements

**Data Validation:**
- User role values shall be constrained to 'artist' or 'buyer' (database CHECK constraint)
- Rating values shall be constrained to 1-5 range (database CHECK constraint)
- Order status values shall be validated against predefined list
- Email format validation through database UNIQUE constraint

**Data Privacy:**
- Passwords shall never be stored in plain text
- Payment details shall be stored securely and only accessible to authorized users
- User data shall only be accessible to the user themselves or authorized roles

**Audit Trail:**
- All database records shall include created_at timestamps
- Order status changes shall be trackable through order records
- User registration dates shall be recorded

### 2.4.8. Operational Requirements

**Logging:**
- HTTP requests shall be logged using Morgan middleware (development mode)
- Server errors shall be logged to console for debugging
- Error stack traces shall be logged for troubleshooting

**Monitoring:**
- Server health can be checked via root endpoint (GET /)
- API responses shall include appropriate status codes for monitoring
- Database connection status can be verified through application startup

**Backup and Recovery:**
- Database schema scripts allow for database recreation
- Seed data scripts enable test data restoration
- Image uploads stored in file system require file system backup procedures

**Configuration Management:**
- Environment variables shall be used for sensitive configuration
- .env file shall be excluded from version control
- Configuration shall be documented in README and .env.example

### 2.4.9. Constraints

**Technical Constraints:**
- Node.js version 14 or higher required
- PostgreSQL database required
- Modern web browser with JavaScript enabled required
- Network connectivity required for API communication

**Business Constraints:**
- Payment processing is manual (JazzCash) - no automated payment gateway integration
- Image storage is local file system - no cloud storage integration
- Single server deployment - no load balancing or distributed architecture

**Regulatory Constraints:**
- System shall comply with basic web security best practices
- User data protection through secure password hashing
- No personal data encryption beyond password hashing (may need enhancement for production)

