
# Searchable Projects Page

**Student:** Mary Clier Mediano  
**Course:** BSIT  
**Activity:** Performance Task 2

## Guide Questions

### 1. Which of your files are Client Components, and why?

The `searchable-page.tsx` and `favorite-button.tsx` files are Client Components because they use React state and event handlers to handle user interactions.

### 2. Why is your `/projects` page not a Client Component?

The `/projects` page is a Server Component because it retrieves the project data and displays the page. It does not need client-side state or event handlers.

### 3. How does the list get from the server page to the search box?

The server page imports the projects array from `lib/projects.ts` and passes it to the `SearchableProjects` component through props. The Client Component receives the list and filters it based on the user's search input.
