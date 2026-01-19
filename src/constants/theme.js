import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const COLORS = {
    bg: '#000',
    text: '#fff',
    textSecondary: '#AFAFAF',
    buttonBg: '#1c1c1c',
    operator: '#FF9500',
    equals: '#1FD660',
    clear: '#D2D2D2', // Light gray
    delete: '#424242', // Darker gray for backspace
};

export const SIZES = {
    padding: 10,
    btnSize: (width / 4) - 55,
    radius: 40,
};

{/* 
    
{
  "application": {
    "name": "Calculator App",
    "platform": "iOS",
    "framework": "React Native CLI",
    "features": {
      "calculator": {
        "description": "Basic calculator functionality (add, subtract, multiply, divide)"
      },
      "appLifecycleTracking": {
        "description": "Detect when the calculator app goes to background, is minimized, or closed",
        "events": [
          "APP_BACKGROUND",
          "APP_FOREGROUND",
          "APP_TERMINATED"
        ]
      },
      "settingsSessionTracking": {
        "description": "Track how long the user stays in the iOS Settings app after leaving the calculator app",
        "startCondition": "Calculator app moves to background",
        "endCondition": "Calculator app returns to foreground",
        "dataStored": {
          "sessionStartTime": "timestamp",
          "sessionEndTime": "timestamp",
          "totalSessionDuration": "milliseconds"
        }
      },
      "ui": {
        "buttons": [
          {
            "label": "V",
            "action": "Show Settings App Session Time"
          }
        ],
        "display": {
          "sessionTime": "Time spent in Settings app"
        }
      }
    },
    "storage": {
      "type": "Local Storage",
      "options": [
        "AsyncStorage"
      ]
    },
    "limitations": {
      "iosRestrictions": [
        "Cannot directly detect which app (Settings or others) is opened",
        "Session time is inferred based on background and foreground state"
      ]
    }
  }
}
    
*/}