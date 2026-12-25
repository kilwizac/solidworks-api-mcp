---
type: method
interface: IModelDocExtension
member: SaveDeFeaturedFile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, features, file-io, ui]
---

# IModelDocExtension.SaveDeFeaturedFile

Removes all CAD data except the outer surface from a loaded part or assembly document and saves the outer surface as a part.

## Signature

```csharp
System.Boolean SaveDeFeaturedFile(System.String FileName)
```

## Parameters

- `FileName` (System.String): Path and file name for the new, de-featured part

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Save as De-Featured File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_As_Defeatured_File_Example_VB.htm)
- [Save as De-Featured File (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_As_Defeatured_File_Example_VBNET.htm)
- [Save as De-Featured File (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_As_Defeatured_File_Example_CSharp.htm)

## See Also

- `IModelDocExtension.SaveAs`
