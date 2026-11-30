Add-Type -AssemblyName 'System.Drawing'

$sizes = @(192, 512)
$outDir = 'C:\Users\HP\.gemini\antigravity\scratch\rapikan-pwa\icons'

foreach ($sz in $sizes) {
    $bmp = New-Object System.Drawing.Bitmap($sz, $sz, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $gfx = [System.Drawing.Graphics]::FromImage($bmp)
    $gfx.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $gfx.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    # Background gradient biru-pink
    $rect = New-Object System.Drawing.Rectangle(0, 0, $sz, $sz)
    $c1 = [System.Drawing.Color]::FromArgb(255, 169, 211, 255)
    $c2 = [System.Drawing.Color]::FromArgb(255, 255, 211, 229)
    $gb = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, $c1, $c2, [System.Drawing.Drawing2D.LinearGradientMode]::ForwardDiagonal)
    $gfx.FillRectangle($gb, $rect)

    # Hitung posisi folder
    $fx = [int]($sz * 0.22)
    $fy = [int]($sz * 0.42)
    $fw = [int]($sz * 0.56)
    $fh = [int]($sz * 0.38)
    $tw = [int]($sz * 0.22)
    $th = [int]($sz * 0.09)
    $ty = $fy - $th + 4

    # Warna
    $ink   = [System.Drawing.Color]::FromArgb(255, 17, 17, 17)
    $yellow = [System.Drawing.Color]::FromArgb(255, 255, 227, 77)
    $pink  = [System.Drawing.Color]::FromArgb(255, 255, 154, 162)

    $bInk    = New-Object System.Drawing.SolidBrush($ink)
    $bYellow = New-Object System.Drawing.SolidBrush($yellow)
    $bPink   = New-Object System.Drawing.SolidBrush($pink)

    # Shadow folder
    $shadowRect = New-Object System.Drawing.Rectangle(($fx + 8), ($fy + 8), $fw, $fh)
    $gfx.FillRectangle($bInk, $shadowRect)

    # Body folder
    $bodyRect = New-Object System.Drawing.Rectangle($fx, $fy, $fw, $fh)
    $gfx.FillRectangle($bYellow, $bodyRect)

    # Tab folder shadow
    $tabShadow = New-Object System.Drawing.Rectangle(($fx + 4), ($ty + 4), $tw, $th)
    $gfx.FillRectangle($bInk, $tabShadow)

    # Tab folder
    $tabRect = New-Object System.Drawing.Rectangle($fx, $ty, $tw, $th)
    $gfx.FillRectangle($bYellow, $tabRect)

    # Border hitam
    $penW = [float]($sz / 60.0)
    $pen = New-Object System.Drawing.Pen($ink, $penW)
    $gfx.DrawRectangle($pen, $bodyRect)
    $gfx.DrawRectangle($pen, $tabRect)

    # Teks RK
    $fSize = [float]($sz * 0.16)
    $font = New-Object System.Drawing.Font('Arial', $fSize, [System.Drawing.FontStyle]::Bold)
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment    = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
    $tRect = New-Object System.Drawing.RectangleF([float]$fx, [float]$fy, [float]$fw, [float]$fh)
    $tRectShadow = New-Object System.Drawing.RectangleF([float]($fx+4), [float]($fy+4), [float]$fw, [float]$fh)
    $gfx.DrawString('RK', $font, $bInk, $tRectShadow, $sf)
    $gfx.DrawString('RK', $font, $bPink, $tRect, $sf)

    # Bintang Y2K kanan atas
    $starSize = [float]($sz * 0.13)
    $starFont = New-Object System.Drawing.Font('Arial', $starSize, [System.Drawing.FontStyle]::Bold)
    $bYellow2 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 255, 227, 77))
    $starX = [float]($sz * 0.72)
    $starY = [float]($sz * 0.09)
    $gfx.DrawString('*', $starFont, $bInk, ($starX+3), ($starY+3))
    $gfx.DrawString('*', $starFont, $bYellow2, $starX, $starY)

    $gfx.Dispose()

    $outPath = "$outDir\icon-$sz.png"
    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Host "Saved: $outPath"
}

Write-Host 'Semua ikon selesai!'
