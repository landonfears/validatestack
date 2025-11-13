# Instructions for AI Assistants (Claude Code)

This file contains specific instructions for AI assistants when working on the ValidateStack project.

## 🎯 Core Principle: Spec-First Development

**CRITICAL: `bang.yaml` is the single source of truth for this project.**

Before making ANY code changes:
1. **READ** `bang.yaml` to understand the project architecture
2. **CONSULT** the spec for actions, components, models, and journeys
3. **UPDATE** the spec BEFORE implementing features
4. **VALIDATE** alignment: `cd ~/Development/validatestack && bangstack validate`

### Why This Matters
- The spec describes WHAT the system does (declarative)
- The code implements HOW it works (imperative)
- We maintain strict alignment between spec and implementation
- All features must be declared in the spec before being coded

## 📚 Essential Documentation

Read these files BEFORE starting work:

1. **bang.yaml** - Complete specification (ALWAYS read first)
2. **FINAL_HANDOFF.md** - Complete setup & architecture guide
3. **SESSION_SUMMARY.md** - Previous session work summary
4. **V1_COMPLETION.md** - MVP status report
5. **LAUNCH_CHECKLIST.md** - Deployment process

## 🏗️ Project Architecture

### Repository Location
```bash
~/Development/validatestack
```

### Directory Structure
```
validatestack/
├── bang.yaml                    # Specification (source of truth)
├── CLAUDE.md                    # This file
├── src/
│   ├── server.ts               # Express server
│   ├── actions/
│   │   ├── GatherMarketData.ts     # Google Trends integration
│   │   └── SubmitValidation.ts     # Dual market analysis (CORE FEATURE)
│   ├── routes/
│   │   └── index.ts            # API routes
│   ├── lib/
│   │   ├── db.ts               # Prisma client
│   │   └── observability/      # Logging, tracing, metrics
│   ├── prisma/
│   │   └── schema.prisma       # Database schema
│   ├── .env                    # Environment (NOT in git)
│   └── frontend/
│       ├── src/
│       │   ├── pages/
│       │   │   ├── Home.tsx           # Landing page
│       │   │   ├── ValidateIdea.tsx   # Validation form
│       │   │   └── Results.tsx        # Results display
│       │   └── index.html      # Dark mode detection
│       └── tailwind.config.js  # Dark mode: ["class"]
└── scripts/
    ├── prerelease.sh           # Pre-release validation
    └── sync-version.sh         # Version sync
```

## 🚨 CRITICAL: Environment & Security

### Environment Variables
```bash
# Location: src/.env (NEVER commit this file)
PORT=3001
NODE_ENV=development
DATABASE_URL=postgresql://neondb_owner:npg_GXhd32uWHjrP@...
```

**SECURITY RULES:**
- ❌ NEVER commit `.env` files
- ❌ NEVER expose credentials in code
- ✅ ALWAYS use `.env.example` for templates
- ✅ Database credentials have been rotated (npg_GXhd32uWHjrP)

### .gitignore
The following patterns are protected:
```
.env
.env.local
.env.*
*.env
!.env.example
src/.env
src/frontend/.env
```

## 🔧 Development Commands

### Starting the Application
```bash
# Backend (Terminal 1)
cd ~/Development/validatestack/src
npm run dev
# → http://localhost:3001

# Frontend (Terminal 2)
cd ~/Development/validatestack/src/frontend
npm run dev
# → http://localhost:3000
```

### Database Operations
```bash
cd ~/Development/validatestack/src

# Push schema changes
npx prisma db push

# View database
npx prisma studio

# Generate client
npx prisma generate
```

### Validation & Testing
```bash
cd ~/Development/validatestack

# Validate spec
bangstack validate

# Run backend tests
cd src && npx tsx test-submit-validation.ts
cd src && npx tsx test-api-route.ts
```

## 💡 Key Features & Design Decisions

### 1. Dual Market Analysis (UNIQUE COMPETITIVE ADVANTAGE)
**File**: `src/actions/SubmitValidation.ts` (lines 118-287)

This is ValidateStack's core differentiator:
- **Solution Space**: Analyzes direct competitors (your specific approach)
- **Problem Space**: Analyzes indirect competitors (other solutions to same problem)
- **Result**: Shows differentiation opportunities competitors miss

**When modifying**: Preserve this dual analysis logic - it's our moat.

### 2. Interface-Agnostic Actions
Actions are pure functions that don't know about HTTP:
```typescript
// ✅ Good - Interface agnostic
export async function GatherMarketData(input: GatherMarketDataInput): Promise<GatherMarketDataOutput>

// ❌ Bad - Coupled to HTTP
export async function gatherMarketData(req: Request, res: Response)
```

**Why**: Enables future CLI, job queues, GraphQL without changing action code.

### 3. Observability Built-In
Every action automatically includes:
- Structured logging with correlation IDs
- Distributed tracing
- Performance metrics
- PII sanitization

**Location**: `src/lib/observability/`

### 4. Dark Mode Support
**File**: `src/frontend/index.html` (lines 8-18)

Script runs BEFORE page load to detect system preference:
```javascript
if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  document.documentElement.classList.add('dark')
}
```

**Tailwind config**: `darkMode: ["class"]`

### 5. Google Trends Rate Limiting
**Known Issue**: Free API has ~100 requests/day

**Current Handling**: Graceful error messages
**Roadmap**: Upgrade to SerpAPI in v1.1.0 when profitable

## 🗺️ Product Roadmap

### v1.0.0 (Current - COMPLETE)
- ✅ Backend API with GatherMarketData & SubmitValidation
- ✅ Frontend with 3 pages (Home, Validate, Results)
- ✅ Dark mode support
- ✅ Free tier, unlimited usage

### v1.1.0 (Week 2-3)
- [ ] Clerk authentication
- [ ] Stripe payment
- [ ] Rate limiting (3 validations/month free)
- [ ] Upgrade to SerpAPI
- [ ] Redis caching

### v1.2.0 (Week 3-4)
- [ ] AnalyzeCompetitors action
- [ ] EvaluateSeoOpportunity action
- [ ] AssessRisks action

### v1.3.0 (Week 5-6)
- [ ] GenerateReport (AI synthesis)
- [ ] PDF export
- [ ] Email delivery

### v2.0.0 (Month 2-3)
- [ ] CLI interface: `npx validatestack validate "idea"`
- [ ] Same actions, new interface

## 📝 Common Tasks

### Adding a New Action

1. **Update bang.yaml first**:
```yaml
actions:
  - name: MyNewAction
    description: "What it does"
    component: ResearchEngine
    actor: founder
    status: planned
    version: "1.2.0"
    inputs:
      - name: validation_id
        type: string
    outputs:
      - name: result
        type: json
```

2. **Validate spec**:
```bash
bangstack validate
```

3. **Implement action**:
```bash
cd src/actions
# Create MyNewAction.ts following pattern in GatherMarketData.ts
```

4. **Update bang.yaml status**:
```yaml
status: implemented
```

### Adding a Frontend Page

1. **Create page component**:
```bash
cd src/frontend/src/pages
# Create NewPage.tsx
```

2. **Add route in App.tsx**:
```typescript
<Route path="/new-page" element={<NewPage />} />
```

3. **Test dark mode support**:
- Use `text-foreground` and `bg-background` for theme-aware colors
- Test with system in both light and dark mode

### Modifying Database Schema

1. **Update**: `src/prisma/schema.prisma`

2. **Push changes**:
```bash
cd src
npx prisma db push
npx prisma generate
```

3. **Update bang.yaml models** to match

## 🚀 Deployment Process

See `LAUNCH_CHECKLIST.md` for complete guide.

### Quick Deploy
```bash
# Backend → Railway
cd ~/Development/validatestack/src
railway init
railway up

# Frontend → Vercel
cd ~/Development/validatestack/src/frontend
vercel --prod
```

### Environment Variables (Production)
```bash
# Railway
railway variables set DATABASE_URL="..."
railway variables set PORT=3001
railway variables set NODE_ENV=production

# Vercel
vercel env add VITE_API_URL production
```

## 🎨 Code Style Guidelines

### TypeScript
- Use explicit types for action inputs/outputs
- Avoid `any` - use `unknown` if type is truly unknown
- Export interfaces from action files

### React/Frontend
- Functional components with hooks
- Use Tailwind classes (no inline styles)
- Dark mode: Use theme-aware colors (`text-foreground`, `bg-background`)
- Component files: PascalCase.tsx

### Actions
- Pure functions (no side effects except database/API)
- Include observability (logger, tracer, metrics)
- Error handling with specific error messages
- Document with JSDoc comments

### Database
- Use Prisma for all database operations
- Never write raw SQL unless absolutely necessary
- Always use transactions for multi-step operations

## 🐛 Debugging

### Backend Issues
```bash
# Check logs
cd ~/Development/validatestack/src
npm run dev
# Logs include correlation IDs

# Test action directly
npx tsx test-submit-validation.ts
```

### Frontend Issues
```bash
# Check browser console
# Verify API URL in network tab

# Test API independently
curl -X POST http://localhost:3001/api/validations \
  -H "Content-Type: application/json" \
  -d '{"idea_description":"test","target_market":"test"}'
```

### Database Issues
```bash
# View data
cd src
npx prisma studio

# Check connection
npx prisma db push --skip-generate
```

## 📊 Important Metrics

### Current Status (v1.0.0)
- **Lines of Code**: ~5,000
- **Files Generated**: 90 (via Bangstack)
- **Actions Implemented**: 2 (GatherMarketData, SubmitValidation)
- **Actions Planned**: 11
- **Test Coverage**: Manual tests in `src/test-*.ts`

### Performance Targets
- API response time: < 15 seconds (Google Trends API is slow)
- Database queries: < 100ms
- Frontend first paint: < 2 seconds

## 🔍 Key Files to Review

When starting work, always review:

1. **bang.yaml** - Understand current state
2. **src/actions/SubmitValidation.ts** - Core business logic
3. **src/actions/GatherMarketData.ts** - Market research logic
4. **src/frontend/src/pages/ValidateIdea.tsx** - Main user flow
5. **src/frontend/src/pages/Results.tsx** - Results display

## 🚨 Things to NEVER Do

1. ❌ Commit `.env` files with real credentials
2. ❌ Modify actions without updating `bang.yaml`
3. ❌ Skip `bangstack validate` before committing
4. ❌ Change the dual market analysis logic without discussing
5. ❌ Remove observability code (logger, tracer, metrics)
6. ❌ Use `npm version` directly (use `npm run release:*` instead)
7. ❌ Push to main without running `npm run prerelease`
8. ❌ Add dependencies without updating both package.json files

## 💬 Communication Guidelines

When providing updates to the user:
- Reference file locations with line numbers (e.g., `src/actions/GatherMarketData.ts:45-173`)
- Explain WHY decisions were made, not just WHAT changed
- Flag any spec-code misalignments immediately
- Ask for clarification on ambiguous requirements
- Proactively suggest improvements to architecture or UX

## 🎯 Success Criteria

Before marking work complete:
- [ ] `bangstack validate` passes
- [ ] Spec updated to reflect changes
- [ ] Manual testing completed
- [ ] Dark mode tested (if frontend changes)
- [ ] No credentials in git
- [ ] Documentation updated

## 📞 Getting Help

If stuck or unsure:
1. Read `FINAL_HANDOFF.md` for technical context
2. Check `bang.yaml` for specification details
3. Review `V1_COMPLETION.md` for architectural decisions
4. Ask the user for clarification on product decisions

## 🎉 Remember

ValidateStack's mission is to **prevent founders from wasting months building products nobody wants**.

Every feature should serve this goal by providing:
- ✅ Actionable insights (not just data)
- ✅ Clear recommendations (BUILD/INVESTIGATE/PIVOT)
- ✅ Specific next steps (what to do now)
- ✅ Context for metrics (why numbers matter)

**Built with Bangstack** - Spec-first development that scales.
