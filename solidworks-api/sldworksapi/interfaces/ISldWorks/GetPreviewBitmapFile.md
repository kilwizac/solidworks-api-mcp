---
type: method
interface: ISldWorks
member: GetPreviewBitmapFile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP2
categories: [core, documents, file-io, ui]
---

# ISldWorks.GetPreviewBitmapFile

Gets the specified preview bitmap of a document and saves it as a Windows bitmap file (.bmp) using the specified filename.

## Signature

```csharp
System.Boolean GetPreviewBitmapFile(System.String DocumentPath, System.String ConfigName, System.String BitMapFile)
```

## Parameters

- `DocumentPath` (System.String): Path and file name of the SOLIDWORKS document whose preview bitmap (.bmp) you want to save
- `ConfigName` (System.String): Name of the configuration
- `BitMapFile` (System.String): Filename for the preview

## Return Value

True if the preview bitmap (.bmp) is saved, false if not

## Availability

SOLIDWORKS 2008 Sp2, Revision Number 16.2

## Examples

- [Save Configuration Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Configuration_Data_Example_CSharp.htm)
- [Save Configuration Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Configuration_Data_Example_VBNET.htm)
- [Save Configuration Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Configuration_Data_Example_VB.htm)

## See Also

- `ISldWorks.GetPreviewBitmap`
- `ISldWorks.PreviewDoc`
- `ISldWorks.PreviewDocx64`
- `IModelDoc2.SaveBMP`
