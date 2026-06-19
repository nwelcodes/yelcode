$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$PhotoDir = Join-Path $Root "photos"
$MusicDir = Join-Path $Root "music"

$PhotoExtensions = @(".jpg", ".jpeg", ".png", ".gif", ".webp")
$MusicExtensions = @(".mp3")

function Convert-NameToTitle($Name) {
  $Base = [System.IO.Path]::GetFileNameWithoutExtension($Name)
  return ($Base -replace "[-_]+", " ").Trim()
}

$Photos = @(Get-ChildItem -LiteralPath $PhotoDir -File |
  Where-Object { $PhotoExtensions -contains $_.Extension.ToLowerInvariant() } |
  Sort-Object Name |
  ForEach-Object {
    [ordered]@{
      title = Convert-NameToTitle $_.Name
      file = "photos/$($_.Name)"
      caption = "A memory from our album."
    }
  })

$Music = @(Get-ChildItem -LiteralPath $MusicDir -File |
  Where-Object { $MusicExtensions -contains $_.Extension.ToLowerInvariant() } |
  Sort-Object Name |
  ForEach-Object {
    [ordered]@{
      title = Convert-NameToTitle $_.Name
      artist = "Our playlist"
      file = "music/$($_.Name)"
      cover = ""
    }
  })

$Photos | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath (Join-Path $PhotoDir "photos.json") -Encoding UTF8
$Music | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath (Join-Path $MusicDir "playlist.json") -Encoding UTF8

Write-Host "Updated photos/photos.json with $($Photos.Count) photo(s)."
Write-Host "Updated music/playlist.json with $($Music.Count) song(s)."
