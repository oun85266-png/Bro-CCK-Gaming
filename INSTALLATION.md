# Installation Guide - MAO AI Dubbing Studio

## Prerequisites
- Node.js (v18+)
- Python 3.10+ (for FastAPI backend)
- FFmpeg (for video processing)

## Quick Start (Web & Development)
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.

## Android APK Build
```bash
flutter clean
flutter pub get
flutter analyze
flutter build apk --release
```
APK output: `build/app/outputs/flutter-apk/app-release.apk`
