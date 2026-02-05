# ResumeTool - AI-Powered Resume Scoring Platform

A full-stack web application that analyzes resumes using AI and provides detailed scoring, feedback, and actionable recommendations.

## 🚀 Features

### Frontend
- Modern React + TypeScript application
- Tailwind CSS v4 for styling
- Drag-and-drop file upload
- User authentication (login/signup)
- Beautiful modal-based UI
- Real-time toast notifications
- Responsive design

### Backend (Supabase)
- User authentication with Supabase Auth
- Secure file storage in Supabase Storage
- AI-powered resume analysis using OpenAI GPT-4
- Resume history tracking
- RESTful API with Hono framework

## 📋 Prerequisites

- Node.js 18+ or Bun
- Supabase account (free tier works)
- OpenAI API key (optional - falls back to mock data)

## 🛠️ Installation

### 1. Clone or Download the Project

If you exported from Figma Make, extract the zip file. Otherwise, ensure you have all the project files.

### 2. Install Dependencies

```bash
# Using npm
npm install

# Using pnpm
pnpm install

# Using bun
bun install
```

### 3. Set Up Supabase

This project is pre-configured with Supabase. The connection details are in `/utils/supabase/info.tsx`.

**Important:** The Supabase project used in Figma Make is temporary. For production use:

1. Create a new Supabase project at https://supabase.com
2. Update `/utils/supabase/info.tsx` with your project credentials
3. Set up the following environment variables in your Supabase Edge Functions:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `OPENAI_API_KEY` (optional)

### 4. Configure OpenAI (Optional)

To enable real AI-powered resume analysis:

1. Get an API key from https://platform.openai.com
2. Add it to your Supabase Edge Functions environment variables as `OPENAI_API_KEY`

Without this key, the app will use comprehensive mock analysis data.

### 5. Deploy Edge Functions

The backend server is located in `/supabase/functions/server/`.

To deploy to Supabase:

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref YOUR_PROJECT_REF

# Deploy functions
supabase functions deploy server
```

## 🚀 Running Locally

### Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── ui/           # Reusable UI components
│   │   │   ├── AuthModal.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── ResultsModal.tsx
│   │   │   └── UploadArea.tsx
│   │   └── App.tsx           # Main application component
│   ├── styles/
│   │   ├── fonts.css
│   │   ├── index.css
│   │   ├── tailwind.css
│   │   └── theme.css
│   └── utils/
│       └── supabase.ts
├── supabase/
│   └── functions/
│       └── server/
│           ├── index.tsx      # Main server with all API endpoints
│           └── kv_store.tsx   # Key-value store utilities
├── utils/
│   └── supabase/
│       └── info.tsx           # Supabase configuration
└── package.json
```

## 🔌 API Endpoints

All endpoints are prefixed with `/make-server-b68d01f2/`

### Authentication
- `POST /signup` - Create new user account
  - Body: `{ email, password, name }`

### Resume Analysis
- `POST /upload` - Upload and analyze resume
  - Headers: `Authorization: Bearer <access_token>`
  - Body: FormData with `file` field (PDF or DOCX)
  - Returns: Analysis results with scores and recommendations

### History
- `GET /history` - Get user's resume analysis history
  - Headers: `Authorization: Bearer <access_token>`
  - Returns: Array of past analyses

## 🎨 Key Technologies

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Supabase** - Backend (Auth, Storage, Database)
- **Hono** - Edge function web framework
- **OpenAI GPT-4** - AI resume analysis
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library
- **Sonner** - Toast notifications

## 🔒 Security Notes

- User passwords are hashed by Supabase Auth
- Files are stored in private Supabase Storage buckets
- Signed URLs are used for secure file access
- Service role key is only used server-side
- CORS is configured for security

## 📊 Resume Analysis Criteria

The AI analyzes resumes across 6 key categories:

1. **Formatting** - Layout, structure, and visual presentation
2. **Content** - Relevance and quality of information
3. **Impact** - Achievement-focused language and results
4. **Keywords** - ATS optimization and industry terms
5. **Brevity** - Conciseness and clarity
6. **Achievements** - Quantifiable results and metrics

## 🤝 Contributing

This is a Figma Make project. To contribute:

1. Fork the project in Figma Make
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📝 License

This project was created with Figma Make.

## 🆘 Support

For issues related to:
- **Figma Make**: Check Figma Make documentation
- **Supabase**: Visit https://supabase.com/docs
- **OpenAI**: Visit https://platform.openai.com/docs

## 🎯 Future Enhancements

- [ ] PDF report generation
- [ ] Resume history dashboard
- [ ] LinkedIn profile analysis
- [ ] Cover letter generation
- [ ] Targeted resume creation
- [ ] Multiple resume versions
- [ ] Job posting matching
- [ ] Email notifications
- [ ] Social login (Google, GitHub)

---

Built with ❤️ using Figma Make
