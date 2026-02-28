# Content AI Transformer - Project TODO

## Phase 1: Database & Architecture
- [ ] Design database schema for content transformations
- [ ] Create tables: transformations, platforms, export_history
- [ ] Set up authentication system (already included)
- [ ] Configure LLM and image generation integrations

## Phase 2: Core UI & Editor
- [ ] Create landing/home page with feature overview
- [ ] Build content input form with paste support
- [ ] Implement platform selector component
- [ ] Create live preview panel for selected platform
- [ ] Add responsive design for mobile and desktop

## Phase 3: Content Rewriting
- [ ] Implement GPT-4 integration for text rewriting
- [ ] Create platform-specific prompts (Blog, Facebook, Instagram, Twitter, LinkedIn)
- [ ] Add Arabic language support for all prompts
- [ ] Build rewriting UI with loading states
- [ ] Add error handling and retry logic

## Phase 4: Image Generation
- [ ] Integrate DALL-E 3 for image generation
- [ ] Create platform-specific image dimensions (Blog, Facebook, Instagram, Twitter, LinkedIn)
- [ ] Implement image prompt generation from article description
- [ ] Add image preview and regeneration option
- [ ] Optimize images for each platform

## Phase 5: Dashboard & History
- [ ] Build dashboard layout with sidebar
- [ ] Create transformation history table
- [ ] Implement search functionality
- [ ] Add filter by platform and date
- [ ] Create content detail view

## Phase 6: Export Options
- [ ] Implement copy-to-clipboard for text
- [ ] Add image download functionality
- [ ] Create PDF export with text and image
- [ ] Add batch export option
- [ ] Implement social media share preview

## Phase 7: Testing & Polish
- [ ] Write unit tests for core functions
- [ ] Test responsive design on mobile
- [ ] Test Arabic language rendering
- [ ] Performance optimization
- [ ] Final bug fixes and improvements
- [ ] Create user documentation

## Completed
- [x] Project initialization with web-db-user scaffold
- [x] Database schema design (platforms, transformations, exportHistory)
- [x] Database helpers and queries
- [x] tRPC transformations router setup
- [x] Home page with Arabic language support
- [x] Editor page UI with platform selector
- [x] Navigation between pages
