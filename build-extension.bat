@echo off
setlocal
set "DANMO_DIR=%~dp0..\danmo"

if not exist "%DANMO_DIR%\packages\extension\package.json" (
  echo Danmo source was not found at "%DANMO_DIR%".
  echo Place the danmo and danmo-host folders next to each other.
  goto :failed
)
where pnpm >nul 2>&1
if errorlevel 1 (
  echo pnpm was not found. Install Node.js and pnpm, then reopen this window.
  goto :failed
)
pushd "%DANMO_DIR%" || goto :failed
echo Building shared package...
call pnpm --filter @danmo/shared build
if errorlevel 1 goto :build_failed
echo Building Chrome extension...
call pnpm --filter @danmo/extension build
if errorlevel 1 goto :build_failed
if not exist "extension_pack\manifest.json" (
  echo Build output is missing extension_pack\manifest.json.
  goto :build_failed
)
echo.
echo Build complete: %CD%\extension_pack
echo Open chrome://extensions and click Reload on the installed extension.
echo For a new installation, enable Developer mode and load the unpacked folder above.
popd
pause
exit /b 0

:build_failed
popd
:failed
echo.
echo Build failed. Check the messages above.
pause
exit /b 1
