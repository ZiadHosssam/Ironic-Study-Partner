# Iron Reminder - Package for Mozilla Add-on Store
# This script creates a ZIP file ready for submission
# IMPORTANT: Files must be at the ROOT of the ZIP, not in a subfolder!

$extensionDir = "c:\Users\Ziad\Desktop\IronRemidner"
$outputZip = "c:\Users\Ziad\Desktop\iron-reminder-v2.0.zip"

# Remove old ZIP if it exists
if (Test-Path $outputZip) {
    Remove-Item $outputZip -Force
    Write-Host "Removed old ZIP file" -ForegroundColor Yellow
}

Write-Host "Creating ZIP package..." -ForegroundColor Cyan

# Files to include in the package
$filesToInclude = @(
    "manifest.json",
    "background.js",
    "popup.html",
    "popup.js",
    "popup.css",
    "reminder.html",
    "reminder.js",
    "iron.mp4",
    "icon48.png",
    "icon96.png",
    "README.md"
)

# Change to extension directory so files are at root of ZIP
Push-Location $extensionDir

try {
    # Create ZIP with files at root level (CRITICAL for Firefox!)
    Compress-Archive -Path $filesToInclude -DestinationPath $outputZip -Force
    
    Write-Host ""
    Write-Host "Package created successfully!" -ForegroundColor Green
    Write-Host "Location: $outputZip" -ForegroundColor White
    Write-Host ""
    Write-Host "Files included (at ZIP root):" -ForegroundColor Cyan
    $filesToInclude | ForEach-Object { Write-Host "  - $_" -ForegroundColor Gray }
    
    Write-Host ""
    Write-Host "Ready to upload to Mozilla Add-on Store!" -ForegroundColor Green
    Write-Host "Upload at: https://addons.mozilla.org/developers/" -ForegroundColor White
}
finally {
    # Return to original directory
    Pop-Location
}
