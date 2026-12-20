# MEN Auth Template

After cloning the repo, open a terminal in the project folder.

## 1. Install dependencies

```bash
npm install
```

## 2. Set up environment variables

Rename `.env.example`, to `.env` - it should already include these variables:

```env
MONGODB_URI=
SESSION_SECRET=
```

- **MONGODB_URI:** Add your own MongoDB connection URI.
- **SESSION_SECRET:** Run the following command to generate a random string:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the generated string and paste it after `SESSION_SECRET=`.

Doublecheck that `.env` is in your `.gitignore` so your secrets are not uploaded to GitHub.