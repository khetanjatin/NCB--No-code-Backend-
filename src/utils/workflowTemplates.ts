import { SerializedWorkflow } from "@/types/workflow";

export interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  icon: string;
  color: string;
  estimatedTime: string;
  features: string[];
  workflow: SerializedWorkflow;
}

// Template 1: Authentication & Authorization
const authTemplate: WorkflowTemplate = {
  id: "auth-template-001",
  name: "User Authentication System",
  description: "Complete authentication workflow with login, signup, password reset, and JWT-based authorization",
  category: "Authentication",
  tags: ["auth", "jwt", "security", "login", "signup"],
  difficulty: "intermediate",
  icon: "Shield",
  color: "bg-blue-600",
  estimatedTime: "15 min",
  features: [
    "User Registration & Login",
    "JWT Token Authentication",
    "Password Reset Flow",
    "Protected Routes",
    "Role-Based Access Control"
  ],
  workflow: {
    version: "1.0",
    metadata: {
      name: "User Authentication System",
      description: "Complete authentication workflow with login, signup, and password reset",
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString(),
    },
    nodes: [
      {
        id: "node_1",
        type: "api",
        position: { x: 100, y: 50 },
        data: {
          method: "POST",
          path: "/auth/signup",
          description: "User registration endpoint",
          parameters: [
            { name: "email", type: "string", required: true, description: "User email address" },
            { name: "password", type: "string", required: true, description: "User password (min 8 chars)" },
            { name: "name", type: "string", required: true, description: "Full name" }
          ],
          requestBodySample: JSON.stringify({
            email: "user@example.com",
            password: "SecurePass123!",
            name: "John Doe"
          }, null, 2),
          authRequired: false,
          baseUrl: "/api/v1",
          tags: ["auth", "public"]
        }
      },
      {
        id: "node_2",
        type: "validation",
        position: { x: 450, y: 50 },
        data: {
          label: "Signup Validation",
          iconName: "Shield",
          color: "bg-red-600",
          nodeType: "validation",
          rules: [
            {
              id: "val_1",
              field: "email",
              type: "pattern",
              condition: "matches",
              value: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
              errorMessage: "Invalid email format",
              enabled: true,
              severity: "error"
            },
            {
              id: "val_2",
              field: "password",
              type: "length",
              condition: "min",
              value: "8",
              errorMessage: "Password must be at least 8 characters",
              enabled: true,
              severity: "error"
            }
          ],
          isExpanded: true,
          status: "idle",
          validationMode: "strict",
          stopOnFirstError: true
        }
      },
      {
        id: "node_3",
        type: "transformation",
        position: { x: 800, y: 50 },
        data: {
          label: "Hash Password",
          iconName: "Code",
          color: "bg-blue-600",
          nodeType: "transformation",
          transformations: [
            {
              id: "trans_1",
              type: "format",
              field: "password",
              operation: "hash",
              value: "bcrypt",
              newField: "hashedPassword",
              enabled: true
            }
          ],
          isExpanded: true,
          status: "idle"
        }
      },
      {
        id: "node_4",
        type: "database",
        position: { x: 1150, y: 50 },
        data: {
          label: "Create User",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "users"
        }
      },
      {
        id: "node_5",
        type: "response",
        position: { x: 1500, y: 50 },
        data: {
          statusCode: 201,
          responseBody: JSON.stringify({
            success: true,
            message: "User created successfully",
            user: {
              id: "{{userId}}",
              email: "{{email}}",
              name: "{{name}}"
            }
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: false,
          cacheMaxAge: 0
        }
      },
      {
        id: "node_6",
        type: "api",
        position: { x: 100, y: 350 },
        data: {
          method: "POST",
          path: "/auth/login",
          description: "User login endpoint",
          parameters: [
            { name: "email", type: "string", required: true, description: "User email" },
            { name: "password", type: "string", required: true, description: "User password" }
          ],
          requestBodySample: JSON.stringify({
            email: "user@example.com",
            password: "SecurePass123!"
          }, null, 2),
          authRequired: false,
          baseUrl: "/api/v1",
          tags: ["auth", "public"]
        }
      },
      {
        id: "node_7",
        type: "database",
        position: { x: 450, y: 350 },
        data: {
          label: "Find User",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "users"
        }
      },
      {
        id: "node_8",
        type: "transformation",
        position: { x: 800, y: 350 },
        data: {
          label: "Generate JWT",
          iconName: "Code",
          color: "bg-blue-600",
          nodeType: "transformation",
          transformations: [
            {
              id: "trans_2",
              type: "format",
              field: "userId",
              operation: "jwt_sign",
              value: "secret_key",
              newField: "token",
              enabled: true
            }
          ],
          isExpanded: true,
          status: "idle"
        }
      },
      {
        id: "node_9",
        type: "response",
        position: { x: 1150, y: 350 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            message: "Login successful",
            token: "{{jwt_token}}",
            user: {
              id: "{{userId}}",
              email: "{{email}}",
              name: "{{name}}"
            }
          }, null, 2),
          contentType: "application/json",
          customHeaders: [
            { key: "Authorization", value: "Bearer {{token}}", enabled: true }
          ],
          templates: [],
          enableCORS: true,
          enableCache: false,
          cacheMaxAge: 0
        }
      },
      {
        id: "node_10",
        type: "api",
        position: { x: 100, y: 650 },
        data: {
          method: "GET",
          path: "/auth/me",
          description: "Get current authenticated user",
          parameters: [],
          requestBodySample: "",
          authRequired: true,
          baseUrl: "/api/v1",
          tags: ["auth", "protected"]
        }
      },
      {
        id: "node_11",
        type: "validation",
        position: { x: 450, y: 650 },
        data: {
          label: "JWT Validation",
          iconName: "Shield",
          color: "bg-red-600",
          nodeType: "validation",
          rules: [
            {
              id: "val_3",
              field: "authorization",
              type: "required",
              condition: "exists",
              value: "",
              errorMessage: "Authorization header required",
              enabled: true,
              severity: "error"
            }
          ],
          isExpanded: true,
          status: "idle",
          validationMode: "strict",
          stopOnFirstError: true
        }
      },
      {
        id: "node_12",
        type: "database",
        position: { x: 800, y: 650 },
        data: {
          label: "Get User Details",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "users"
        }
      },
      {
        id: "node_13",
        type: "response",
        position: { x: 1150, y: 650 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            user: {
              id: "{{userId}}",
              email: "{{email}}",
              name: "{{name}}",
              role: "{{role}}"
            }
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: false,
          cacheMaxAge: 0
        }
      }
    ],
    connections: [
      { id: "edge_1", source: "node_1", target: "node_2" },
      { id: "edge_2", source: "node_2", target: "node_3" },
      { id: "edge_3", source: "node_3", target: "node_4" },
      { id: "edge_4", source: "node_4", target: "node_5" },
      { id: "edge_5", source: "node_6", target: "node_7" },
      { id: "edge_6", source: "node_7", target: "node_8" },
      { id: "edge_7", source: "node_8", target: "node_9" },
      { id: "edge_8", source: "node_10", target: "node_11" },
      { id: "edge_9", source: "node_11", target: "node_12" },
      { id: "edge_10", source: "node_12", target: "node_13" }
    ]
  }
};

// Template 2: CRUD Operations
const crudTemplate: WorkflowTemplate = {
  id: "crud-template-002",
  name: "Complete CRUD API",
  description: "Full Create, Read, Update, Delete operations with pagination, filtering, and search capabilities",
  category: "Data Management",
  tags: ["crud", "api", "database", "pagination"],
  difficulty: "beginner",
  icon: "Database",
  color: "bg-green-600",
  estimatedTime: "10 min",
  features: [
    "Create, Read, Update, Delete Operations",
    "Pagination & Filtering",
    "Search Functionality",
    "Input Validation",
    "Error Handling"
  ],
  workflow: {
    version: "1.0",
    metadata: {
      name: "Complete CRUD API",
      description: "Full CRUD operations with pagination and filtering",
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString(),
    },
    nodes: [
      {
        id: "node_1",
        type: "api",
        position: { x: 100, y: 50 },
        data: {
          method: "GET",
          path: "/items",
          description: "Get all items with pagination",
          parameters: [
            { name: "page", type: "number", required: false, description: "Page number (default: 1)" },
            { name: "limit", type: "number", required: false, description: "Items per page (default: 10)" },
            { name: "search", type: "string", required: false, description: "Search query" },
            { name: "sort", type: "string", required: false, description: "Sort field" }
          ],
          requestBodySample: "",
          authRequired: false,
          baseUrl: "/api/v1",
          tags: ["items", "public"]
        }
      },
      {
        id: "node_2",
        type: "transformation",
        position: { x: 450, y: 50 },
        data: {
          label: "Process Query Params",
          iconName: "Code",
          color: "bg-blue-600",
          nodeType: "transformation",
          transformations: [
            {
              id: "trans_1",
              type: "filter",
              field: "search",
              operation: "contains",
              value: "",
              enabled: true
            },
            {
              id: "trans_2",
              type: "sort",
              field: "sort",
              operation: "ascending",
              value: "createdAt",
              enabled: true
            }
          ],
          isExpanded: true,
          status: "idle"
        }
      },
      {
        id: "node_3",
        type: "database",
        position: { x: 800, y: 50 },
        data: {
          label: "Fetch Items",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "items"
        }
      },
      {
        id: "node_4",
        type: "response",
        position: { x: 1150, y: 50 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            data: [],
            pagination: {
              page: 1,
              limit: 10,
              total: 0,
              totalPages: 0
            }
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: true,
          cacheMaxAge: 300
        }
      },
      {
        id: "node_5",
        type: "api",
        position: { x: 100, y: 300 },
        data: {
          method: "POST",
          path: "/items",
          description: "Create a new item",
          parameters: [
            { name: "name", type: "string", required: true, description: "Item name" },
            { name: "description", type: "string", required: false, description: "Item description" },
            { name: "category", type: "string", required: true, description: "Item category" },
            { name: "price", type: "number", required: true, description: "Item price" }
          ],
          requestBodySample: JSON.stringify({
            name: "Product Name",
            description: "Product description",
            category: "Electronics",
            price: 99.99
          }, null, 2),
          authRequired: true,
          baseUrl: "/api/v1",
          tags: ["items", "protected"]
        }
      },
      {
        id: "node_6",
        type: "validation",
        position: { x: 450, y: 300 },
        data: {
          label: "Input Validation",
          iconName: "Shield",
          color: "bg-red-600",
          nodeType: "validation",
          rules: [
            {
              id: "val_1",
              field: "name",
              type: "required",
              condition: "exists",
              value: "",
              errorMessage: "Name is required",
              enabled: true,
              severity: "error"
            },
            {
              id: "val_2",
              field: "price",
              type: "range",
              condition: "min",
              value: "0",
              errorMessage: "Price must be positive",
              enabled: true,
              severity: "error"
            }
          ],
          isExpanded: true,
          status: "idle",
          validationMode: "strict",
          stopOnFirstError: true
        }
      },
      {
        id: "node_7",
        type: "database",
        position: { x: 800, y: 300 },
        data: {
          label: "Create Item",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "items"
        }
      },
      {
        id: "node_8",
        type: "response",
        position: { x: 1150, y: 300 },
        data: {
          statusCode: 201,
          responseBody: JSON.stringify({
            success: true,
            message: "Item created successfully",
            data: {
              id: "{{itemId}}",
              name: "{{name}}",
              category: "{{category}}",
              price: "{{price}}"
            }
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: false,
          cacheMaxAge: 0
        }
      },
      {
        id: "node_9",
        type: "api",
        position: { x: 100, y: 550 },
        data: {
          method: "PUT",
          path: "/items/:id",
          description: "Update an existing item",
          parameters: [
            { name: "id", type: "string", required: true, description: "Item ID" },
            { name: "name", type: "string", required: false, description: "Updated name" },
            { name: "description", type: "string", required: false, description: "Updated description" },
            { name: "price", type: "number", required: false, description: "Updated price" }
          ],
          requestBodySample: JSON.stringify({
            name: "Updated Product Name",
            price: 149.99
          }, null, 2),
          authRequired: true,
          baseUrl: "/api/v1",
          tags: ["items", "protected"]
        }
      },
      {
        id: "node_10",
        type: "database",
        position: { x: 450, y: 550 },
        data: {
          label: "Update Item",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "items"
        }
      },
      {
        id: "node_11",
        type: "response",
        position: { x: 800, y: 550 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            message: "Item updated successfully",
            data: {
              id: "{{itemId}}",
              name: "{{name}}",
              updatedAt: "{{timestamp}}"
            }
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: false,
          cacheMaxAge: 0
        }
      },
      {
        id: "node_12",
        type: "api",
        position: { x: 100, y: 800 },
        data: {
          method: "DELETE",
          path: "/items/:id",
          description: "Delete an item",
          parameters: [
            { name: "id", type: "string", required: true, description: "Item ID to delete" }
          ],
          requestBodySample: "",
          authRequired: true,
          baseUrl: "/api/v1",
          tags: ["items", "protected"]
        }
      },
      {
        id: "node_13",
        type: "database",
        position: { x: 450, y: 800 },
        data: {
          label: "Delete Item",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "items"
        }
      },
      {
        id: "node_14",
        type: "response",
        position: { x: 800, y: 800 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            message: "Item deleted successfully"
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: false,
          cacheMaxAge: 0
        }
      }
    ],
    connections: [
      { id: "edge_1", source: "node_1", target: "node_2" },
      { id: "edge_2", source: "node_2", target: "node_3" },
      { id: "edge_3", source: "node_3", target: "node_4" },
      { id: "edge_4", source: "node_5", target: "node_6" },
      { id: "edge_5", source: "node_6", target: "node_7" },
      { id: "edge_6", source: "node_7", target: "node_8" },
      { id: "edge_7", source: "node_9", target: "node_10" },
      { id: "edge_8", source: "node_10", target: "node_11" },
      { id: "edge_9", source: "node_12", target: "node_13" },
      { id: "edge_10", source: "node_13", target: "node_14" }
    ]
  }
};

// Template 3: Admin Dashboard Backend
const adminDashboardTemplate: WorkflowTemplate = {
  id: "admin-dashboard-template-003",
  name: "Admin Dashboard Backend",
  description: "Backend APIs for admin dashboard with analytics, user management, and activity tracking",
  category: "Admin",
  tags: ["admin", "dashboard", "analytics", "users"],
  difficulty: "intermediate",
  icon: "Code",
  color: "bg-purple-600",
  estimatedTime: "20 min",
  features: [
    "Analytics & Statistics",
    "User Management",
    "Activity Logs",
    "Role-Based Access",
    "Chart Data APIs"
  ],
  workflow: {
    version: "1.0",
    metadata: {
      name: "Admin Dashboard Backend",
      description: "Complete admin dashboard backend with analytics and user management",
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString(),
    },
    nodes: [
      {
        id: "node_1",
        type: "api",
        position: { x: 100, y: 50 },
        data: {
          method: "GET",
          path: "/dashboard/stats",
          description: "Get dashboard analytics overview",
          parameters: [],
          requestBodySample: "",
          authRequired: true,
          baseUrl: "/api/v1",
          tags: ["admin", "analytics"]
        }
      },
      {
        id: "node_2",
        type: "database",
        position: { x: 450, y: 50 },
        data: {
          label: "Fetch Analytics",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "analytics"
        }
      },
      {
        id: "node_3",
        type: "transformation",
        position: { x: 800, y: 50 },
        data: {
          label: "Calculate Stats",
          iconName: "Code",
          color: "bg-blue-600",
          nodeType: "transformation",
          transformations: [
            {
              id: "trans_1",
              type: "aggregate",
              field: "users",
              operation: "count",
              value: "",
              newField: "totalUsers",
              enabled: true
            },
            {
              id: "trans_2",
              type: "aggregate",
              field: "revenue",
              operation: "sum",
              value: "",
              newField: "totalRevenue",
              enabled: true
            }
          ],
          isExpanded: true,
          status: "idle"
        }
      },
      {
        id: "node_4",
        type: "response",
        position: { x: 1150, y: 50 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            stats: {
              totalUsers: 1250,
              totalOrders: 3480,
              totalRevenue: 125000,
              growth: "+12.5%"
            }
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: true,
          cacheMaxAge: 300
        }
      },
      {
        id: "node_5",
        type: "api",
        position: { x: 100, y: 300 },
        data: {
          method: "GET",
          path: "/dashboard/charts/sales",
          description: "Get sales chart data",
          parameters: [
            { name: "period", type: "string", required: false, description: "Time period (week/month/year)" }
          ],
          requestBodySample: "",
          authRequired: true,
          baseUrl: "/api/v1",
          tags: ["admin", "charts"]
        }
      },
      {
        id: "node_6",
        type: "database",
        position: { x: 450, y: 300 },
        data: {
          label: "Fetch Sales Data",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "orders"
        }
      },
      {
        id: "node_7",
        type: "transformation",
        position: { x: 800, y: 300 },
        data: {
          label: "Format Chart Data",
          iconName: "Code",
          color: "bg-blue-600",
          nodeType: "transformation",
          transformations: [
            {
              id: "trans_3",
              type: "aggregate",
              field: "sales",
              operation: "group_by",
              value: "date",
              enabled: true
            }
          ],
          isExpanded: true,
          status: "idle"
        }
      },
      {
        id: "node_8",
        type: "response",
        position: { x: 1150, y: 300 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            chartData: [
              { month: "Jan", sales: 12000 },
              { month: "Feb", sales: 15000 },
              { month: "Mar", sales: 18000 }
            ]
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: true,
          cacheMaxAge: 600
        }
      },
      {
        id: "node_9",
        type: "api",
        position: { x: 100, y: 550 },
        data: {
          method: "GET",
          path: "/users",
          description: "Get all users with role filtering",
          parameters: [
            { name: "role", type: "string", required: false, description: "Filter by role (admin/user)" },
            { name: "page", type: "number", required: false, description: "Page number" }
          ],
          requestBodySample: "",
          authRequired: true,
          baseUrl: "/api/v1",
          tags: ["admin", "users"]
        }
      },
      {
        id: "node_10",
        type: "validation",
        position: { x: 450, y: 550 },
        data: {
          label: "Admin Access Check",
          iconName: "Shield",
          color: "bg-red-600",
          nodeType: "validation",
          rules: [
            {
              id: "val_1",
              field: "userRole",
              type: "custom",
              condition: "equals",
              value: "admin",
              errorMessage: "Admin access required",
              enabled: true,
              severity: "error"
            }
          ],
          isExpanded: true,
          status: "idle",
          validationMode: "strict",
          stopOnFirstError: true
        }
      },
      {
        id: "node_11",
        type: "database",
        position: { x: 800, y: 550 },
        data: {
          label: "Fetch Users",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "users"
        }
      },
      {
        id: "node_12",
        type: "response",
        position: { x: 1150, y: 550 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            users: [],
            pagination: {
              page: 1,
              total: 0
            }
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: false,
          cacheMaxAge: 0
        }
      },
      {
        id: "node_13",
        type: "api",
        position: { x: 100, y: 800 },
        data: {
          method: "PATCH",
          path: "/users/:id/role",
          description: "Update user role",
          parameters: [
            { name: "id", type: "string", required: true, description: "User ID" },
            { name: "role", type: "string", required: true, description: "New role (admin/user)" }
          ],
          requestBodySample: JSON.stringify({
            role: "admin"
          }, null, 2),
          authRequired: true,
          baseUrl: "/api/v1",
          tags: ["admin", "users"]
        }
      },
      {
        id: "node_14",
        type: "database",
        position: { x: 450, y: 800 },
        data: {
          label: "Update User Role",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "users"
        }
      },
      {
        id: "node_15",
        type: "response",
        position: { x: 800, y: 800 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            message: "User role updated successfully"
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: false,
          cacheMaxAge: 0
        }
      }
    ],
    connections: [
      { id: "edge_1", source: "node_1", target: "node_2" },
      { id: "edge_2", source: "node_2", target: "node_3" },
      { id: "edge_3", source: "node_3", target: "node_4" },
      { id: "edge_4", source: "node_5", target: "node_6" },
      { id: "edge_5", source: "node_6", target: "node_7" },
      { id: "edge_6", source: "node_7", target: "node_8" },
      { id: "edge_7", source: "node_9", target: "node_10" },
      { id: "edge_8", source: "node_10", target: "node_11" },
      { id: "edge_9", source: "node_11", target: "node_12" },
      { id: "edge_10", source: "node_13", target: "node_14" },
      { id: "edge_11", source: "node_14", target: "node_15" }
    ]
  }
};

// Template 4: Landing Page Backend
const landingPageTemplate: WorkflowTemplate = {
  id: "landing-page-template-004",
  name: "Landing Page Backend",
  description: "Backend APIs for landing pages with contact forms, newsletter subscriptions, and content management",
  category: "Web",
  tags: ["landing-page", "contact", "newsletter", "cms"],
  difficulty: "beginner",
  icon: "Globe",
  color: "bg-orange-600",
  estimatedTime: "12 min",
  features: [
    "Contact Form Submission",
    "Newsletter Subscription",
    "Portfolio/Projects API",
    "Testimonials Management",
    "Email Notifications"
  ],
  workflow: {
    version: "1.0",
    metadata: {
      name: "Landing Page Backend",
      description: "Complete backend for landing pages with forms and content",
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString(),
    },
    nodes: [
      {
        id: "node_1",
        type: "api",
        position: { x: 100, y: 50 },
        data: {
          method: "POST",
          path: "/contact",
          description: "Contact form submission",
          parameters: [
            { name: "name", type: "string", required: true, description: "Sender name" },
            { name: "email", type: "string", required: true, description: "Sender email" },
            { name: "message", type: "string", required: true, description: "Message content" }
          ],
          requestBodySample: JSON.stringify({
            name: "John Doe",
            email: "john@example.com",
            message: "I would like to discuss a project..."
          }, null, 2),
          authRequired: false,
          baseUrl: "/api/v1",
          tags: ["contact", "public"]
        }
      },
      {
        id: "node_2",
        type: "validation",
        position: { x: 450, y: 50 },
        data: {
          label: "Form Validation",
          iconName: "Shield",
          color: "bg-red-600",
          nodeType: "validation",
          rules: [
            {
              id: "val_1",
              field: "email",
              type: "pattern",
              condition: "matches",
              value: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
              errorMessage: "Invalid email format",
              enabled: true,
              severity: "error"
            },
            {
              id: "val_2",
              field: "message",
              type: "length",
              condition: "min",
              value: "10",
              errorMessage: "Message too short",
              enabled: true,
              severity: "error"
            }
          ],
          isExpanded: true,
          status: "idle",
          validationMode: "strict",
          stopOnFirstError: true
        }
      },
      {
        id: "node_3",
        type: "database",
        position: { x: 800, y: 50 },
        data: {
          label: "Save Contact",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "contacts"
        }
      },
      {
        id: "node_4",
        type: "transformation",
        position: { x: 1150, y: 50 },
        data: {
          label: "Send Email Notification",
          iconName: "Code",
          color: "bg-blue-600",
          nodeType: "transformation",
          transformations: [
            {
              id: "trans_1",
              type: "format",
              field: "email",
              operation: "send_email",
              value: "admin@example.com",
              enabled: true
            }
          ],
          isExpanded: true,
          status: "idle"
        }
      },
      {
        id: "node_5",
        type: "response",
        position: { x: 1500, y: 50 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            message: "Thank you for contacting us! We'll get back to you soon."
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: false,
          cacheMaxAge: 0
        }
      },
      {
        id: "node_6",
        type: "api",
        position: { x: 100, y: 350 },
        data: {
          method: "POST",
          path: "/newsletter/subscribe",
          description: "Newsletter subscription",
          parameters: [
            { name: "email", type: "string", required: true, description: "Subscriber email" }
          ],
          requestBodySample: JSON.stringify({
            email: "subscriber@example.com"
          }, null, 2),
          authRequired: false,
          baseUrl: "/api/v1",
          tags: ["newsletter", "public"]
        }
      },
      {
        id: "node_7",
        type: "validation",
        position: { x: 450, y: 350 },
        data: {
          label: "Email Validation",
          iconName: "Shield",
          color: "bg-red-600",
          nodeType: "validation",
          rules: [
            {
              id: "val_3",
              field: "email",
              type: "pattern",
              condition: "matches",
              value: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
              errorMessage: "Invalid email format",
              enabled: true,
              severity: "error"
            }
          ],
          isExpanded: true,
          status: "idle",
          validationMode: "strict",
          stopOnFirstError: true
        }
      },
      {
        id: "node_8",
        type: "database",
        position: { x: 800, y: 350 },
        data: {
          label: "Save Subscriber",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "subscribers"
        }
      },
      {
        id: "node_9",
        type: "response",
        position: { x: 1150, y: 350 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            message: "Successfully subscribed to newsletter!"
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: false,
          cacheMaxAge: 0
        }
      },
      {
        id: "node_10",
        type: "api",
        position: { x: 100, y: 600 },
        data: {
          method: "GET",
          path: "/portfolio/projects",
          description: "Get portfolio projects",
          parameters: [
            { name: "category", type: "string", required: false, description: "Filter by category" }
          ],
          requestBodySample: "",
          authRequired: false,
          baseUrl: "/api/v1",
          tags: ["portfolio", "public"]
        }
      },
      {
        id: "node_11",
        type: "database",
        position: { x: 450, y: 600 },
        data: {
          label: "Fetch Projects",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "projects"
        }
      },
      {
        id: "node_12",
        type: "response",
        position: { x: 800, y: 600 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            projects: [
              {
                id: 1,
                title: "Project Title",
                description: "Project description",
                image: "image-url.jpg",
                category: "Web Development"
              }
            ]
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: true,
          cacheMaxAge: 3600
        }
      },
      {
        id: "node_13",
        type: "api",
        position: { x: 100, y: 850 },
        data: {
          method: "GET",
          path: "/testimonials",
          description: "Get customer testimonials",
          parameters: [],
          requestBodySample: "",
          authRequired: false,
          baseUrl: "/api/v1",
          tags: ["testimonials", "public"]
        }
      },
      {
        id: "node_14",
        type: "database",
        position: { x: 450, y: 850 },
        data: {
          label: "Fetch Testimonials",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "testimonials"
        }
      },
      {
        id: "node_15",
        type: "response",
        position: { x: 800, y: 850 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            testimonials: [
              {
                id: 1,
                name: "Client Name",
                company: "Company Inc",
                message: "Great service!",
                rating: 5
              }
            ]
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: true,
          cacheMaxAge: 3600
        }
      }
    ],
    connections: [
      { id: "edge_1", source: "node_1", target: "node_2" },
      { id: "edge_2", source: "node_2", target: "node_3" },
      { id: "edge_3", source: "node_3", target: "node_4" },
      { id: "edge_4", source: "node_4", target: "node_5" },
      { id: "edge_5", source: "node_6", target: "node_7" },
      { id: "edge_6", source: "node_7", target: "node_8" },
      { id: "edge_7", source: "node_8", target: "node_9" },
      { id: "edge_8", source: "node_10", target: "node_11" },
      { id: "edge_9", source: "node_11", target: "node_12" },
      { id: "edge_10", source: "node_13", target: "node_14" },
      { id: "edge_11", source: "node_14", target: "node_15" }
    ]
  }
};

// Template 5: API Integration Hub
const apiIntegrationTemplate: WorkflowTemplate = {
  id: "api-integration-template-005",
  name: "External API Integration Hub",
  description: "Pre-configured integrations with popular third-party services like Stripe, email services, maps, and weather",
  category: "Integration",
  tags: ["api", "stripe", "email", "maps", "weather", "payments"],
  difficulty: "advanced",
  icon: "Zap",
  color: "bg-indigo-600",
  estimatedTime: "25 min",
  features: [
    "Stripe Payment Integration",
    "Email Service (NodeMailer)",
    "Google Maps Geocoding",
    "Weather API",
    "Webhook Handlers"
  ],
  workflow: {
    version: "1.0",
    metadata: {
      name: "External API Integration Hub",
      description: "Complete third-party API integration template",
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString(),
    },
    nodes: [
      {
        id: "node_1",
        type: "api",
        position: { x: 100, y: 50 },
        data: {
          method: "POST",
          path: "/payment/stripe/checkout",
          description: "Create Stripe checkout session",
          parameters: [
            { name: "amount", type: "number", required: true, description: "Amount in cents" },
            { name: "currency", type: "string", required: true, description: "Currency code (USD, EUR)" },
            { name: "items", type: "array", required: true, description: "Cart items" }
          ],
          requestBodySample: JSON.stringify({
            amount: 9999,
            currency: "USD",
            items: [
              { name: "Product 1", quantity: 2, price: 4999 }
            ]
          }, null, 2),
          authRequired: true,
          baseUrl: "/api/v1",
          tags: ["payment", "stripe"]
        }
      },
      {
        id: "node_2",
        type: "validation",
        position: { x: 450, y: 50 },
        data: {
          label: "Payment Validation",
          iconName: "Shield",
          color: "bg-red-600",
          nodeType: "validation",
          rules: [
            {
              id: "val_1",
              field: "amount",
              type: "range",
              condition: "min",
              value: "50",
              errorMessage: "Minimum amount is $0.50",
              enabled: true,
              severity: "error"
            }
          ],
          isExpanded: true,
          status: "idle",
          validationMode: "strict",
          stopOnFirstError: true
        }
      },
      {
        id: "node_3",
        type: "transformation",
        position: { x: 800, y: 50 },
        data: {
          label: "Create Stripe Session",
          iconName: "Code",
          color: "bg-blue-600",
          nodeType: "transformation",
          transformations: [
            {
              id: "trans_1",
              type: "format",
              field: "payment",
              operation: "stripe_checkout",
              value: "sk_test_xxx",
              enabled: true
            }
          ],
          isExpanded: true,
          status: "idle"
        }
      },
      {
        id: "node_4",
        type: "database",
        position: { x: 1150, y: 50 },
        data: {
          label: "Save Payment Intent",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "payments"
        }
      },
      {
        id: "node_5",
        type: "response",
        position: { x: 1500, y: 50 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            sessionId: "{{stripe_session_id}}",
            url: "{{checkout_url}}"
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: false,
          cacheMaxAge: 0
        }
      },
      {
        id: "node_6",
        type: "api",
        position: { x: 100, y: 350 },
        data: {
          method: "POST",
          path: "/payment/webhook",
          description: "Stripe webhook handler",
          parameters: [],
          requestBodySample: JSON.stringify({
            type: "payment_intent.succeeded",
            data: {}
          }, null, 2),
          authRequired: false,
          baseUrl: "/api/v1",
          tags: ["payment", "webhook"]
        }
      },
      {
        id: "node_7",
        type: "validation",
        position: { x: 450, y: 350 },
        data: {
          label: "Webhook Signature",
          iconName: "Shield",
          color: "bg-red-600",
          nodeType: "validation",
          rules: [
            {
              id: "val_2",
              field: "stripe-signature",
              type: "custom",
              condition: "verify",
              value: "webhook_secret",
              errorMessage: "Invalid webhook signature",
              enabled: true,
              severity: "error"
            }
          ],
          isExpanded: true,
          status: "idle",
          validationMode: "strict",
          stopOnFirstError: true
        }
      },
      {
        id: "node_8",
        type: "database",
        position: { x: 800, y: 350 },
        data: {
          label: "Update Payment Status",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "payments"
        }
      },
      {
        id: "node_9",
        type: "response",
        position: { x: 1150, y: 350 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            received: true
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: false,
          enableCache: false,
          cacheMaxAge: 0
        }
      },
      {
        id: "node_10",
        type: "api",
        position: { x: 100, y: 600 },
        data: {
          method: "POST",
          path: "/email/send",
          description: "Send email via NodeMailer",
          parameters: [
            { name: "to", type: "string", required: true, description: "Recipient email" },
            { name: "subject", type: "string", required: true, description: "Email subject" },
            { name: "body", type: "string", required: true, description: "Email body (HTML)" }
          ],
          requestBodySample: JSON.stringify({
            to: "recipient@example.com",
            subject: "Welcome!",
            body: "<h1>Welcome to our platform</h1>"
          }, null, 2),
          authRequired: true,
          baseUrl: "/api/v1",
          tags: ["email", "notification"]
        }
      },
      {
        id: "node_11",
        type: "transformation",
        position: { x: 450, y: 600 },
        data: {
          label: "Send Email",
          iconName: "Code",
          color: "bg-blue-600",
          nodeType: "transformation",
          transformations: [
            {
              id: "trans_2",
              type: "format",
              field: "email",
              operation: "send_nodemailer",
              value: "smtp_config",
              enabled: true
            }
          ],
          isExpanded: true,
          status: "idle"
        }
      },
      {
        id: "node_12",
        type: "database",
        position: { x: 800, y: 600 },
        data: {
          label: "Log Email",
          iconName: "Database",
          color: "bg-green-600",
          nodeType: "database",
          projectUrl: "",
          apiKey: "",
          selectedTable: "email_logs"
        }
      },
      {
        id: "node_13",
        type: "response",
        position: { x: 1150, y: 600 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            message: "Email sent successfully"
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: false,
          cacheMaxAge: 0
        }
      },
      {
        id: "node_14",
        type: "api",
        position: { x: 100, y: 850 },
        data: {
          method: "GET",
          path: "/maps/geocode",
          description: "Google Maps geocoding",
          parameters: [
            { name: "address", type: "string", required: true, description: "Address to geocode" }
          ],
          requestBodySample: "",
          authRequired: false,
          baseUrl: "/api/v1",
          tags: ["maps", "location"]
        }
      },
      {
        id: "node_15",
        type: "transformation",
        position: { x: 450, y: 850 },
        data: {
          label: "Call Google Maps API",
          iconName: "Code",
          color: "bg-blue-600",
          nodeType: "transformation",
          transformations: [
            {
              id: "trans_3",
              type: "format",
              field: "address",
              operation: "geocode",
              value: "google_maps_api_key",
              enabled: true
            }
          ],
          isExpanded: true,
          status: "idle"
        }
      },
      {
        id: "node_16",
        type: "response",
        position: { x: 800, y: 850 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            location: {
              lat: 40.7128,
              lng: -74.0060,
              formatted_address: "New York, NY, USA"
            }
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: true,
          cacheMaxAge: 86400
        }
      },
      {
        id: "node_17",
        type: "api",
        position: { x: 100, y: 1100 },
        data: {
          method: "GET",
          path: "/weather",
          description: "Get weather data",
          parameters: [
            { name: "city", type: "string", required: true, description: "City name" }
          ],
          requestBodySample: "",
          authRequired: false,
          baseUrl: "/api/v1",
          tags: ["weather", "external"]
        }
      },
      {
        id: "node_18",
        type: "transformation",
        position: { x: 450, y: 1100 },
        data: {
          label: "Fetch Weather API",
          iconName: "Code",
          color: "bg-blue-600",
          nodeType: "transformation",
          transformations: [
            {
              id: "trans_4",
              type: "format",
              field: "city",
              operation: "weather_api",
              value: "weather_api_key",
              enabled: true
            }
          ],
          isExpanded: true,
          status: "idle"
        }
      },
      {
        id: "node_19",
        type: "response",
        position: { x: 800, y: 1100 },
        data: {
          statusCode: 200,
          responseBody: JSON.stringify({
            success: true,
            weather: {
              city: "New York",
              temperature: 72,
              condition: "Sunny",
              humidity: 65
            }
          }, null, 2),
          contentType: "application/json",
          customHeaders: [],
          templates: [],
          enableCORS: true,
          enableCache: true,
          cacheMaxAge: 1800
        }
      }
    ],
    connections: [
      { id: "edge_1", source: "node_1", target: "node_2" },
      { id: "edge_2", source: "node_2", target: "node_3" },
      { id: "edge_3", source: "node_3", target: "node_4" },
      { id: "edge_4", source: "node_4", target: "node_5" },
      { id: "edge_5", source: "node_6", target: "node_7" },
      { id: "edge_6", source: "node_7", target: "node_8" },
      { id: "edge_7", source: "node_8", target: "node_9" },
      { id: "edge_8", source: "node_10", target: "node_11" },
      { id: "edge_9", source: "node_11", target: "node_12" },
      { id: "edge_10", source: "node_12", target: "node_13" },
      { id: "edge_11", source: "node_14", target: "node_15" },
      { id: "edge_12", source: "node_15", target: "node_16" },
      { id: "edge_13", source: "node_17", target: "node_18" },
      { id: "edge_14", source: "node_18", target: "node_19" }
    ]
  }
};

// Export all templates
export const workflowTemplates: WorkflowTemplate[] = [
  authTemplate,
  crudTemplate,
  adminDashboardTemplate,
  landingPageTemplate,
  apiIntegrationTemplate
];

// Helper function to get template by ID
export const getTemplateById = (id: string): WorkflowTemplate | undefined => {
  return workflowTemplates.find(template => template.id === id);
};

// Helper function to get templates by category
export const getTemplatesByCategory = (category: string): WorkflowTemplate[] => {
  return workflowTemplates.filter(template => template.category === category);
};

// Helper function to get templates by difficulty
export const getTemplatesByDifficulty = (difficulty: "beginner" | "intermediate" | "advanced"): WorkflowTemplate[] => {
  return workflowTemplates.filter(template => template.difficulty === difficulty);
};
