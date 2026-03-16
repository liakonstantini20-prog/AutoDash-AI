Add-Type -Path "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\System.IO.Compression.dll"

$pdfPath = "C:\Users\Liako\.gemini\antigravity\scratch\Personal Landing Page\dist\AutoDash_AI_Full_Review.pdf"
$bytes = [System.IO.File]::ReadAllBytes($pdfPath)
$text = [System.Text.Encoding]::UTF8.GetString($bytes)

# Extract text between stream and endstream markers
$matches = [regex]::Matches($text, 'stream\r?\n([\s\S]*?)\r?\nendstream')
foreach ($m in $matches) {
    $content = $m.Groups[1].Value
    # Try to find readable text
    $tjMatches = [regex]::Matches($content, '\((.*?)\)')
    foreach ($tj in $tjMatches) {
        $val = $tj.Groups[1].Value
        if ($val.Length -gt 2 -and $val -notmatch '[\x00-\x08]') {
            Write-Output $val
        }
    }
}
