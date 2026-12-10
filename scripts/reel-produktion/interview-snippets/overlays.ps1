# Erzeugt pro Untertitel-Häppchen ein 1080x1920-PNG (Hook-Box oben + Untertitel unten) und je Clip eine ffconcat-Liste
param([string]$Dir)
Add-Type -AssemblyName System.Drawing
$plan = Get-Content -Raw -Encoding UTF8 "$Dir\plan.json" | ConvertFrom-Json
$fc = New-Object System.Drawing.Text.PrivateFontCollection
$fc.AddFontFile("$Dir\Poppins-Medium.ttf")
$fam = $fc.Families[0]
$W = 1080; $H = 1920
$hookFont = New-Object System.Drawing.Font($fam, 48, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$subPx = 60
$fmt = [System.Drawing.StringFormat]::GenericTypographic

function Measure-W($g, $t, $font) { return $g.MeasureString($t, $font, 4000, $script:fmt).Width }
function Wrap($g, $text, $font, $maxW) {
  $lines = @(); $line = ''
  foreach ($w in $text.Split(' ')) {
    $p = if ($line) { "$line $w" } else { $w }
    if ((Measure-W $g $p $font) -gt $maxW -and $line) { $lines += $line; $line = $w } else { $line = $p }
  }
  if ($line) { $lines += $line }
  return ,$lines
}
function RoundRect($x, $y, $w, $h, $r) {
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath; $d = 2 * $r
  $p.AddArc($x, $y, $d, $d, 180, 90); $p.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $p.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90); $p.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $p.CloseFigure(); return $p
}

foreach ($c in $plan) {
  $od = "$Dir\ov\$($c.n)"; New-Item -ItemType Directory -Force $od | Out-Null
  $list = @("ffconcat version 1.0")
  $i = 0
  foreach ($s in $c.subs) {
    $i++
    $bmp = New-Object System.Drawing.Bitmap($W, $H, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = 'AntiAlias'; $g.TextRenderingHint = 'AntiAliasGridFit'; $g.Clear([System.Drawing.Color]::Transparent)
    # Hook-Box oben (weiß, Unterkante y=395)
    $hl = Wrap $g $c.hook $hookFont 940
    $lh = 66; $px = 40; $py = 30
    $bw = 0; foreach ($l in $hl) { $bw = [Math]::Max($bw, (Measure-W $g $l $hookFont)) }
    $bw += 2 * $px; $bh = $hl.Count * $lh + 2 * $py
    $bx = ($W - $bw) / 2; $by = 375 - $bh
    $g.FillPath((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)), (RoundRect $bx $by $bw $bh 12))
    $ink = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 30, 26, 22))
    for ($k = 0; $k -lt $hl.Count; $k++) {
      $lw = Measure-W $g $hl[$k] $hookFont
      $g.DrawString($hl[$k], $hookFont, $ink, [single](($W - $lw) / 2), [single]($by + $py + $k * $lh + ($lh - $hookFont.GetHeight($g)) / 2), $fmt)
    }
    # Untertitel (weiß mit dunkler Kontur, Unterkante y=1600)
    $subFont = New-Object System.Drawing.Font($fam, $subPx, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
    $sl = Wrap $g $s.t $subFont 860
    $slh = 80; $spx = 34; $spy = 22
    $sw = 0; foreach ($l in $sl) { $sw = [Math]::Max($sw, (Measure-W $g $l $subFont)) }
    $sbw = $sw + 2 * $spx; $sbh = $sl.Count * $slh + 2 * $spy
    $sby = 1600 - $sbh
    $g.FillPath((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(215, 38, 32, 27))), (RoundRect (($W - $sbw) / 2) $sby $sbw $sbh 14))
    $wh = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    for ($k = 0; $k -lt $sl.Count; $k++) {
      $lw = Measure-W $g $sl[$k] $subFont
      $g.DrawString($sl[$k], $subFont, $wh, [single](($W - $lw) / 2), [single]($sby + $spy + $k * $slh + ($slh - $subFont.GetHeight($g)) / 2), $fmt)
    }
    $g.Dispose()
    $f = "$od\s$i.png"; $bmp.Save($f, [System.Drawing.Imaging.ImageFormat]::Png); $bmp.Dispose()
    $list += "file 's$i.png'"; $list += ("duration {0:0.000}" -f ([double]$s.b - [double]$s.a)).Replace(',', '.')
  }
  $list += "file 's$i.png'"
  [System.IO.File]::WriteAllLines("$od\list.txt", $list)
  Write-Output "$($c.n): $i Bilder"
}
