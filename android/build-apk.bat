@echo off
setlocal
set "JAVA_HOME=C:\Program Files\Java\jdk-21"
set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
set "GRADLE_BIN=%USERPROFILE%\.gradle\wrapper\dists\gradle-8.14.3-all\10utluxaxniiv4wxiphsi49nj\gradle-8.14.3\bin\gradle.bat"

echo Syncing web files into Android assets...
if exist "%~dp0app\src\main\assets\www" rmdir /s /q "%~dp0app\src\main\assets\www"
mkdir "%~dp0app\src\main\assets\www"
copy /y "%~dp0..\index.html" "%~dp0app\src\main\assets\www\" >nul
copy /y "%~dp0..\manifest.json" "%~dp0app\src\main\assets\www\" >nul
xcopy /e /i /y "%~dp0..\css" "%~dp0app\src\main\assets\www\css" >nul
xcopy /e /i /y "%~dp0..\js" "%~dp0app\src\main\assets\www\js" >nul
mkdir "%~dp0app\src\main\assets\www\assets" >nul
copy /y "%~dp0..\assets\app-icon*.png" "%~dp0app\src\main\assets\www\assets\" >nul

echo Building signed release APK...
pushd "%~dp0"
call "%GRADLE_BIN%" assembleRelease -x lintVitalAnalyzeRelease --no-daemon --max-workers=2
set "RC=%ERRORLEVEL%"
popd
if not "%RC%"=="0" (
  echo Build failed with exit code %RC%
  exit /b %RC%
)

copy /y "%~dp0app\build\outputs\apk\release\app-release.apk" "%~dp0..\CV-PDF-Studio-v3.apk" >nul
copy /y "%~dp0app\build\outputs\apk\release\app-release.apk" "%~dp0..\assets\CV-PDF-Studio.apk" >nul
echo Done! APK ready at: %~dp0..\CV-PDF-Studio-v3.apk and %~dp0..\assets\CV-PDF-Studio.apk
endlocal
