# Mama AI deployment

Deploy the Dockerfile to a Node-compatible HTTPS hosting service. Set OPENAI_API_KEY as a secret, OPENAI_MODEL to a model available in your API account, and ALLOWED_ORIGIN to https://ahmedzayan107.github.io. Never commit secrets. Configure provider spending limits and add authenticated access before making the backend public: CORS and in-memory throttling are not authentication. The frontend assistant.html accepts the deployed server URL. Check /health for configuration status, then test English and Arabic questions using fictional examples only.

The backend retrieves four manually curated topic summaries, not a comprehensive medical corpus. The model is pretrained, not fine-tuned on Crohn's patient data. No clinical validation or live provider testing has been performed. Do not send personal medical records. The assistant is an educational prototype.
