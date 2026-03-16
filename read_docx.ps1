Add-Type -AssemblyName System.IO.Compression.FileSystem
$zipPath = "C:\Users\Liako\.gemini\antigravity\scratch\Personal Landing Page\AutoDash_AI_Landing_Page_Spec.docx"
$zip = [System.IO.Compression.ZipFile]::OpenRead($zipPath)
$entry = $zip.GetEntry("word/document.xml")
$reader = New-Object IO.StreamReader($entry.Open())
$xmlString = $reader.ReadToEnd()
$reader.Close()
$zip.Dispose()

$xml = [xml]$xmlString
$nsMgr = New-Object System.Xml.XmlNamespaceManager($xml.NameTable)
$nsMgr.AddNamespace("w", "http://schemas.openxmlformats.org/wordprocessingml/2006/main")
$nodes = $xml.SelectNodes("//w:t", $nsMgr)
$nodes | ForEach-Object { $_.InnerText }
