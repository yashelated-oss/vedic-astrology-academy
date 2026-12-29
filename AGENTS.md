# Jyoti
- The app is a phone app in `expo/`; all lesson content and scoring are plain data and pure functions in `expo/lib/content` and `expo/lib/progress.ts`, so they can be tested without a phone.
- Progress lives on the phone (AsyncStorage) and there is no account, because lessons work offline and nothing is shared yet.
