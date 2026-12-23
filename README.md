# EverQuest Academy

An offline Windows learning game for math, reading, English, Japanese and typing. The shared build starts with an empty profile list on a fresh Windows and Edge account.

## Play on Windows

1. Download [EverQuestAcademy.exe](./EverQuestAcademy.exe) using the download button on its GitHub file page.
2. Open the executable on Windows with Microsoft Edge installed. The build is unsigned. Review the source or build locally if preferred.
3. Choose **Try Demo** to explore without saving, or **Create profile** to save progress locally.
4. Open **Lessons** to get started. Set the parent PIN under **Family → Manage profiles → Lesson controls**.

The launcher extracts the bundled interface to the current user's LocalAppData folder. Profiles stay in Edge local storage. A computer that already ran this app may show existing local profiles. Never commit exported backups or recovery keys.

See [the guide](README.txt) for saving, lesson rules, testing and credits. The books include original Project Gutenberg notices and licenses in the Library. Check local copyright rules outside the United States.

## Build

Run build.ps1 from Windows PowerShell with the .NET Framework 4.x compiler available. The build requires no API keys or network access. Tests use Node.js, Playwright and Edge with temporary browser profiles.

This independent educational project has no affiliation with the EverQuest game franchise.
