$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
$screenshotsDir = Join-Path $projectRoot 'screenshots'
$releaseApkPath = Join-Path $projectRoot 'android\app\build\outputs\apk\release\app-release.apk'
$debugApkPath = Join-Path $projectRoot 'android\app\build\outputs\apk\debug\app-debug.apk'
$apkPath = if (Test-Path $releaseApkPath) { $releaseApkPath } else { $debugApkPath }
$deviceId = 'emulator-5554'
$packageName = 'com.copilot.cooperativacarmen'

New-Item -ItemType Directory -Force -Path $screenshotsDir | Out-Null

function Invoke-AdbString {
  param([string]$Arguments)
  $output = & adb -s $deviceId $Arguments.Split(' ')
  return ($output | Out-String)
}

function Get-UiDump {
  $tempFile = Join-Path $env:TEMP 'window_dump.xml'
  & adb -s $deviceId shell uiautomator dump /sdcard/window_dump.xml | Out-Null
  & adb -s $deviceId pull /sdcard/window_dump.xml $tempFile | Out-Null
  return [xml](Get-Content $tempFile)
}

function Get-NodeCenter {
  param(
    [xml]$Xml,
    [string]$Text,
    [switch]$Contains
  )

  if ($Contains) {
    $escaped = $Text.Replace("'", "&apos;")
    $node = $Xml.SelectSingleNode("//node[contains(@text, '$escaped') or contains(@content-desc, '$escaped')]")
  } else {
    $escaped = $Text.Replace("'", "&apos;")
    $node = $Xml.SelectSingleNode("//node[@text='$escaped' or @content-desc='$escaped']")
  }

  if (-not $node) {
    throw "No se encontró el nodo: $Text"
  }

  $bounds = $node.bounds
  $match = [regex]::Match($bounds, '\[(\d+),(\d+)\]\[(\d+),(\d+)\]')
  if (-not $match.Success) {
    throw "No se pudieron leer bounds para: $Text"
  }

  $x = [int](($match.Groups[1].ValueAsNumber + $match.Groups[3].ValueAsNumber) / 2)
  $y = [int](($match.Groups[2].ValueAsNumber + $match.Groups[4].ValueAsNumber) / 2)
  return @{ x = $x; y = $y }
}

function Tap-ByText {
  param(
    [string]$Text,
    [switch]$Contains
  )

  $xml = Get-UiDump
  $point = Get-NodeCenter -Xml $xml -Text $Text -Contains:$Contains
  & adb -s $deviceId shell input tap $point.x $point.y | Out-Null
  Start-Sleep -Milliseconds 1200
}

function Save-Screenshot {
  param([string]$Name)
  $devicePath = "/sdcard/$Name"
  $localPath = Join-Path $screenshotsDir $Name
  & adb -s $deviceId shell screencap -p $devicePath | Out-Null
  & adb -s $deviceId pull $devicePath $localPath | Out-Null
  return $localPath
}

if (-not (Test-Path $apkPath)) {
  throw "APK no encontrado en: $apkPath"
}

& adb -s $deviceId shell settings put system accelerometer_rotation 0 | Out-Null
& adb -s $deviceId shell settings put system user_rotation 0 | Out-Null

& adb -s $deviceId install -r $apkPath | Out-Null
& adb -s $deviceId shell pm clear $packageName | Out-Null
& adb -s $deviceId shell monkey -p $packageName -c android.intent.category.LAUNCHER 1 | Out-Null
Start-Sleep -Seconds 5

Save-Screenshot '01_pantalla_principal.png' | Out-Null

Tap-ByText 'Libreta'
Tap-ByText 'Pan dulce' -Contains
Tap-ByText 'Leche' -Contains
Tap-ByText 'Refresco' -Contains
Save-Screenshot '02_registrar_venta.png' | Out-Null

Tap-ByText 'Guardar venta'
Tap-ByText 'OK' -Contains
Tap-ByText 'Reportes'
Tap-ByText 'Cerrar día' -Contains
Tap-ByText 'OK' -Contains
Save-Screenshot '03_cierre_del_dia.png' | Out-Null

Write-Host 'Capturas Android generadas en screenshots/'