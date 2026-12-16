# API Documentation - MAO AI Dubbing Studio

## Base URL
`/api`

## Endpoints
- `POST /api/video/upload` - Upload video file & metadata.
- `POST /api/video/transcribe` - Run speech recognition (Whisper AI).
- `POST /api/video/translate` - Translate subtitles to Khmer/English.
- `GET /api/video/status/:task_id` - Check processing task status.
- `GET /api/voice/voices` - Get available AI voice models.
- `POST /api/voice/generate` - Generate speech from text (Piper/Coqui TTS).
- `POST /api/dubbing/create` - Mix audio and video via FFmpeg.
- `POST /api/export/create` - Render and export final video.
- `GET /api/export/history` - Get export history and download list.
- `GET /api/health` - System health-check endpoint.
