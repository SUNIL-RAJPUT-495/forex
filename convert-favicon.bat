@echo off
echo Converting SVG favicon to ICO format...
echo.

REM Check if ImageMagick is installed
where magick >nul 2>&1
if %errorlevel% neq 0 (
    echo ImageMagick is not installed. Please install it first:
    echo https://imagemagick.org/script/download.php
    echo.
    echo Alternatively, you can use an online converter:
    echo https://convertio.co/svg-ico/
    echo.
    pause
    exit /b 1
)

REM Convert SVG to ICO with multiple sizes
magick convert public/favicon.svg -resize 16x16 public/favicon-16x16.png
magick convert public/favicon.svg -resize 32x32 public/favicon-32x32.png
magick convert public/favicon.svg -resize 48x48 public/favicon-48x48.png
magick convert public/favicon.svg -resize 64x64 public/favicon-64x64.png

REM Create ICO file from multiple sizes
magick convert public/favicon-16x16.png public/favicon-32x32.png public/favicon-48x48.png public/favicon-64x64.png public/favicon.ico

REM Clean up temporary files
del public/favicon-16x16.png public/favicon-32x32.png public/favicon-48x48.png public/favicon-64x64.png

echo.
echo Favicon conversion completed successfully!
echo The new favicon.ico has been created in the public folder.
echo.
pause
