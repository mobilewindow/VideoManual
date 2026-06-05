param(
  [string]$VoiceName = "Microsoft Huihui Desktop"
)

Add-Type -AssemblyName System.Speech

$root = Resolve-Path (Join-Path $PSScriptRoot "..")
$audioDir = Join-Path $root "public\assets\audio"
$videoDir = Join-Path $root "public\assets\videos"
$ffmpeg = Join-Path $root "node_modules\@ffmpeg-installer\win32-x64\ffmpeg.exe"

New-Item -ItemType Directory -Force -Path $audioDir | Out-Null

$clips = @(
  @{
    Id = "01-humidifier";
    Video = "01-humidifier.mp4";
    Duration = 45;
    Text = "打开主机后部湿化瓶舱盖，取出湿化瓶。旋开湿化瓶盖，加入纯净水，水位不要超过最高水位线。将湿化瓶盖拧紧，装回湿化瓶舱室。无论瓶内是否加水，使用时都必须安装湿化瓶。本片为说明书级示意动画，具体以实物为准。";
  },
  @{
    Id = "02-oxygen-start";
    Video = "02-oxygen-start.mp4";
    Duration = 50;
    Text = "接入电源，确认插头和插座接触牢固。打开后部总电源，再按前面板制氧开关。连接鼻氧管，确认管路没有折瘪或堵塞。按流量键调节流量，吸氧时间和流量请遵医嘱。初始开机约三十分钟后，氧浓度进入更稳定状态。";
  },
  @{
    Id = "03-alarm";
    Video = "03-alarm.mp4";
    Duration = 40;
    Text = "绿灯表示系统完好，设备正常运行。黄灯表示氧浓度低警告，可先关机重启观察。红灯闪烁或显示 E 一、E 二、E 三、E 四时，请先停机确认安全。E 一表示压缩机故障，E 二表示低氧流量，E 三表示低氧浓度，E 四表示通讯故障。无法恢复时，请联系 Panasonic 客服或专业维修人员。";
  }
)

foreach ($clip in $clips) {
  $wav = Join-Path $audioDir "$($clip.Id).wav"
  $tmp = Join-Path $videoDir "$($clip.Id).with-audio.mp4"
  $video = Join-Path $videoDir $clip.Video

  $speaker = New-Object System.Speech.Synthesis.SpeechSynthesizer
  $speaker.SelectVoice($VoiceName)
  $speaker.Rate = -1
  $speaker.Volume = 100
  $speaker.SetOutputToWaveFile($wav)
  $speaker.Speak($clip.Text)
  $speaker.Dispose()

  & $ffmpeg -y `
    -i $video `
    -i $wav `
    -filter_complex "[1:a]apad[a]" `
    -map "0:v:0" `
    -map "[a]" `
    -t "$($clip.Duration)" `
    -c:v copy `
    -c:a aac `
    -b:a 128k `
    -movflags +faststart `
    $tmp

  if ($LASTEXITCODE -ne 0) {
    throw "ffmpeg failed for $($clip.Id)"
  }

  Move-Item -Force -LiteralPath $tmp -Destination $video
}

Write-Host "Narration audio generated and merged into MP4 files."
