@echo off
echo ===================================================
echo Starting Firestore Emulator (Manual Workaround)...
echo ===================================================
start "Firestore Emulator" java -jar "%USERPROFILE%\.cache\firebase\emulators\cloud-firestore-emulator-v1.21.0.jar" --port 8085 --host 127.0.0.1

echo Waiting for Firestore to initialize...
timeout /t 3 /nobreak > nul

echo ===================================================
echo Starting Auth, Functions, and Storage Emulators...
echo ===================================================
set FIRESTORE_EMULATOR_HOST=127.0.0.1:8085
npx firebase-tools emulators:start --only functions,auth,storage
