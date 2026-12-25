---
type: method
interface: IPackAndGo
member: GetDocumentNames
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IPackAndGo.GetDocumentNames

Gets the original paths and filenames of all of the model's documents for Pack and Go.

## Signature

```csharp
System.Boolean GetDocumentNames(out System.Object DocumentNames)
```

## Parameters

- `DocumentNames` (System.Object): Array of strings of the original paths and filenames of all of the model's documents

## Return Value

True if the original paths and filenames of all of the model's documents are returned, false if not

## Remarks

To get the drawing documents of the model, set IPackAndGo::IncludeDrawings to true; otherwise, the paths and filenames of the model's drawing documents are not returned.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Pack and Go an Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_an_Assembly_Example_CSharp.htm)
- [Pack and Go an Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_an_Assembly_Example_VBNET.htm)
- [Pack and Go an Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_an_Assembly_Example_VB.htm)

## See Also

- `IPackAndGo.GetDocumentNamesCount`
- `IPackAndGo.IGetDocumentNames`
