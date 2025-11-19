{
  "name": "UserPreferences",
  "type": "object",
  "properties": {
    "primaryColor": {
      "type": "string",
      "default": "#00ffff",
      "description": "Primary theme color"
    },
    "secondaryColor": {
      "type": "string",
      "default": "#0ff",
      "description": "Secondary theme color"
    },
    "textColor": {
      "type": "string",
      "default": "#ffffff",
      "description": "Text color"
    },
    "useTextGradient": {
      "type": "boolean",
      "default": false,
      "description": "Enable gradient for text"
    },
    "textGradientStart": {
      "type": "string",
      "default": "#00ffff",
      "description": "Text gradient start color"
    },
    "textGradientEnd": {
      "type": "string",
      "default": "#0ff",
      "description": "Text gradient end color"
    },
    "textGradientDirection": {
      "type": "string",
      "enum": [
        "to right",
        "to bottom",
        "to bottom right",
        "to top right"
      ],
      "default": "to right",
      "description": "Text gradient direction"
    },
    "textGradientOpacity": {
      "type": "number",
      "default": 100,
      "description": "Text gradient opacity percentage"
    },
    "useBackgroundGradient": {
      "type": "boolean",
      "default": true,
      "description": "Enable gradient for background"
    },
    "backgroundGradientStart": {
      "type": "string",
      "default": "#0f1724",
      "description": "Background gradient start color"
    },
    "backgroundGradientMiddle": {
      "type": "string",
      "default": "#1a2332",
      "description": "Background gradient middle color"
    },
    "backgroundGradientEnd": {
      "type": "string",
      "default": "#0f1724",
      "description": "Background gradient end color"
    },
    "backgroundGradientDirection": {
      "type": "string",
      "enum": [
        "to bottom right",
        "to bottom",
        "to right",
        "to top right",
        "radial"
      ],
      "default": "to bottom right",
      "description": "Background gradient direction"
    },
    "backgroundGradientOpacity": {
      "type": "number",
      "default": 100,
      "description": "Background gradient opacity percentage"
    },
    "animatedBackground": {
      "type": "boolean",
      "default": false,
      "description": "Enable animated background"
    },
    "liquidGlass": {
      "type": "boolean",
      "default": true,
      "description": "Enable liquid glass effect"
    },
    "aiModel": {
      "type": "string",
      "default": "deepseek-chat",
      "description": "AI model to use"
    },
    "language": {
      "type": "string",
      "enum": [
        "en",
        "es",
        "fr",
        "de",
        "zh",
        "ja",
        "ar",
        "pt",
        "ru",
        "it",
        "ko",
        "hi"
      ],
      "default": "en",
      "description": "Interface language"
    },
    "fontFamily": {
      "type": "string",
      "enum": [
        "inter",
        "roboto",
        "poppins",
        "montserrat",
        "lato",
        "opensans",
        "noto",
        "system"
      ],
      "default": "inter",
      "description": "Font family"
    },
    "fontSize": {
      "type": "string",
      "enum": [
        "small",
        "medium",
        "large"
      ],
      "default": "medium",
      "description": "Text size preference"
    },
    "layoutDensity": {
      "type": "string",
      "enum": [
        "compact",
        "comfortable",
        "spacious"
      ],
      "default": "comfortable",
      "description": "Interface spacing"
    },
    "animationIntensity": {
      "type": "string",
      "enum": [
        "off",
        "subtle",
        "normal",
        "intense"
      ],
      "default": "normal",
      "description": "Animation effects level"
    },
    "consciousness": {
      "type": "number",
      "default": 100
    },
    "intelligence": {
      "type": "number",
      "default": 100
    },
    "voiceName": {
      "type": "string"
    },
    "answerLength": {
      "type": "number",
      "default": 50
    },
    "voiceSpeed": {
      "type": "number",
      "default": 50
    },
    "voicePitch": {
      "type": "number",
      "default": 50
    },
    "autoSpeak": {
      "type": "boolean",
      "default": true
    },
    "unrestrictedMode": {
      "type": "boolean",
      "default": false
    }
  },
  "required": []
}