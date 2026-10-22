$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$videoProjectRoot = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
$videoWork = Join-Path $videoProjectRoot 'video-production'
New-Item -ItemType Directory -Force -Path $videoWork | Out-Null
$videoStory = Get-Content (Join-Path $PSScriptRoot 'story.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$videoSpeech = New-Object System.Speech.Synthesis.SpeechSynthesizer
try {
  $videoSpeech.SelectVoice('Microsoft Zira Desktop')
  $videoSpeech.Rate = 2
  for ($videoIndex = 0; $videoIndex -lt $videoStory.Count; $videoIndex++) {
    $videoWav = Join-Path $videoWork ('voice-{0:d2}.wav' -f $videoIndex)
    $videoSpeech.SetOutputToWaveFile($videoWav)
    $videoSpeech.Speak([string]$videoStory[$videoIndex].narration)
    $videoSpeech.SetOutputToNull()
    Write-Output ('Narrated scene {0}: {1}' -f ($videoIndex + 1), $videoStory[$videoIndex].kind)
  }
} finally {
  $videoSpeech.Dispose()
}
