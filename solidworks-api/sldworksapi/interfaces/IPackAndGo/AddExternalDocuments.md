---
type: method
interface: IPackAndGo
member: AddExternalDocuments
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IPackAndGo.AddExternalDocuments

Adds non-SOLIDWORKS files to Pack and Go.

## Signature

```csharp
System.Boolean AddExternalDocuments(System.Object DocumentNames)
```

## Parameters

- `DocumentNames` (System.Object): Array of paths and filenames of non-SOLIDWORKS files to add to Pack and Go

## Return Value

True if the files are added to Pack and Go, false if not

## Remarks

Duplicate files are not allowed. You can add any type of non-SOLIDWORKS file.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Add and Remove Files from Pack And Go (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Files_from_Pack_and_Go_Example_CSharp.htm)
- [Add and Remove Files from Pack and Go (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Files_from_Pack_and_Go_Example_VBNET.htm)
- [Add and Remove Files from Pack and Go (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Files_from_Pack_and_Go_Example_VB.htm)

## See Also

- `IPackAndGo.GetExternalDocuments`
- `IModelDocExtension.GetRenderCustomReferences`
- `IModelDocExtension.GetRenderStockReferences`
- `IPackAndGo.RemoveExternalDocuments`
