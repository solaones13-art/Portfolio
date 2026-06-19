# Save your images to c:\xampp\htdocs\projects\sample\temp-images\
# Then run this script

$publicPath = "c:\xampp\htdocs\projects\sample\public"
$tempPath = "c:\xampp\htdocs\projects\sample\temp-images"

# Convert profile-pic.jpg to base64
if (Test-Path "$tempPath\profile-pic.jpg") {
    $profileBase64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes("$tempPath\profile-pic.jpg"))
    Copy-Item "$tempPath\profile-pic.jpg" "$publicPath\profile-pic.jpg"
    Write-Host "Profile picture copied to public folder"
} else {
    Write-Host "ERROR: Please save profile-pic.jpg to $tempPath"
}

# Convert inspire-logo.jpg to base64
if (Test-Path "$tempPath\inspire-logo.jpg") {
    Copy-Item "$tempPath\inspire-logo.jpg" "$publicPath\sample\inspire-logo.jpg"
    Write-Host "Logo copied to public folder"
} else {
    Write-Host "ERROR: Please save inspire-logo.jpg to $tempPath"
}

Write-Host "Done! Images are ready to use."
