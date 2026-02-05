# 🚀 Quick Start Guide

Get up and running in 5 minutes!

## For VS Code Users

### Step 1: Export from Figma Make
1. Click the **Export** or **Download** button in Figma Make
2. Save the ZIP file to your computer
3. Extract it to a folder (e.g., `resume-tool`)

### Step 2: Open in VS Code
```bash
cd resume-tool
code .
```

### Step 3: Install Dependencies
Open the terminal in VS Code (`Ctrl + ``) and run:
```bash
npm install
```

### Step 4: Start Development Server
```bash
npm run dev
```

### Step 5: Open in Browser
Navigate to: **http://localhost:5173**

That's it! 🎉

---

## 📝 What You Can Do Now

### Test the App
1. **Sign Up**: Create a test account
   - Email: `test@example.com`
   - Password: `password123`
   - Name: `Test User`

2. **Upload Resume**: Drop a PDF or DOCX file
   - Sample resumes work great for testing
   - Max file size: 10MB

3. **View Analysis**: See detailed scoring and recommendations
   - Overall score out of 100
   - Category breakdowns
   - Actionable improvements

### Features to Explore
- ✅ User authentication
- ✅ File upload with drag & drop
- ✅ AI-powered analysis (mock data by default)
- ✅ Beautiful results modal
- ✅ Responsive design
- ✅ Toast notifications

---

## 🎨 Customize the App

### Change Colors
Edit `/src/styles/theme.css`:
```css
:root {
  --primary: #3b82f6;  /* Change this to your brand color */
}
```

### Modify the Logo
Edit `/src/app/components/Navbar.tsx`:
```tsx
<div className="bg-blue-800 text-white px-5 py-2 rounded-lg font-bold">
  YourBrandName  {/* Change this */}
</div>
```

### Update Analysis Criteria
Edit `/supabase/functions/server/index.tsx` to add/remove scoring categories.

---

## 🔧 Optional: Enable Real AI Analysis

By default, the app uses mock analysis. To enable real AI:

### 1. Get OpenAI API Key
- Visit https://platform.openai.com
- Create account and generate API key
- Copy the key (starts with `sk-...`)

### 2. Add to Supabase
- Go to your Supabase dashboard
- Navigate to: Project Settings → Edge Functions
- Click "Add Secret"
- Name: `OPENAI_API_KEY`
- Value: Your API key

### 3. Redeploy Edge Function
```bash
npm install -g supabase
supabase login
supabase link --project-ref YOUR_PROJECT_ID
supabase functions deploy server
```

Now your app will use GPT-4 for real resume analysis! 🧠

---

## 📱 Test on Mobile

1. Find your local IP address:
   ```bash
   # On Mac/Linux
   ifconfig | grep "inet "
   
   # On Windows
   ipconfig
   ```

2. Update Vite config to allow network access:
   Already configured! Just use: `http://YOUR_IP:5173`

3. Open on your phone to test responsive design

---

## 🐛 Common Issues

### Port Already in Use
```bash
# Kill process on port 5173
# Mac/Linux
lsof -ti:5173 | xargs kill -9

# Windows
netstat -ano | findstr :5173
taskkill /PID [PID_NUMBER] /F
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
In VS Code:
1. Press `Ctrl + Shift + P`
2. Type "TypeScript: Restart TS Server"
3. Press Enter

### Supabase Connection Error
- Check internet connection
- Verify `/utils/supabase/info.tsx` has valid credentials
- Check Supabase project status at supabase.com

---

## 📚 Next Steps

### 1. Read Full Documentation
- Check `README.md` for complete documentation
- Read `VSCODE_SETUP.md` for detailed setup
- Review `PROJECT_FILES.md` to understand structure

### 2. Customize Your App
- Change branding and colors
- Modify analysis criteria
- Add new features

### 3. Deploy to Production
- Build: `npm run build`
- Deploy to Vercel, Netlify, or your preferred host
- Configure environment variables

### 4. Set Up Your Own Backend
- Create Supabase project
- Deploy edge functions
- Update credentials

---

## 🎯 Development Workflow

### Daily Development
```bash
# 1. Start dev server
npm run dev

# 2. Make changes in VS Code
# 3. Save files (auto-reload enabled)
# 4. Test in browser
```

### Before Committing
```bash
# 1. Test the build
npm run build

# 2. Preview production build
npm run preview

# 3. Check for errors
```

---

## 💡 Pro Tips

### Keyboard Shortcuts in VS Code
- `Ctrl + P` - Quick file open
- `Ctrl + Shift + P` - Command palette
- `Ctrl + `` - Toggle terminal
- `F5` - Start debugging
- `Ctrl + /` - Toggle comment

### Browser DevTools
- `F12` - Open DevTools
- `Ctrl + Shift + C` - Inspect element
- `Ctrl + Shift + M` - Toggle device toolbar
- Check Console tab for errors

### Hot Module Replacement
- Changes to React components reload instantly
- CSS changes apply without page refresh
- Backend changes require manual refresh

---

## 📞 Get Help

### Check Documentation
1. `README.md` - Full project overview
2. `VSCODE_SETUP.md` - Detailed setup guide
3. `PROJECT_FILES.md` - File structure reference

### Debug Checklist
- [ ] Is dev server running? (Check terminal)
- [ ] Are there errors in browser console?
- [ ] Did you run `npm install`?
- [ ] Are all files present? (Check PROJECT_FILES.md)
- [ ] Is internet connection working? (For Supabase)

### Resources
- Figma Make: https://www.figma.com/make
- Supabase Docs: https://supabase.com/docs
- React Docs: https://react.dev
- Tailwind Docs: https://tailwindcss.com

---

## ✅ Quick Checklist

Setup completed? Check these off:

- [ ] Extracted project files
- [ ] Opened in VS Code
- [ ] Ran `npm install`
- [ ] Ran `npm run dev`
- [ ] Opened http://localhost:5173
- [ ] Created test account
- [ ] Uploaded test resume
- [ ] Viewed analysis results
- [ ] No errors in console

**All checked?** You're ready to develop! 🚀

---

## 🎊 You're All Set!

Your ResumeTool is now running locally. Start building amazing features!

**Happy coding!** 💻✨
