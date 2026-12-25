---
type: property
interface: IPackAndGo
member: FlattenToSingleFolder
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [ui]
readonly: false
---

# IPackAndGo.FlattenToSingleFolder

Gets or sets whether to save all files to the root directory of the Pack and Go destination folder.

## Signature

```csharp
System.Boolean FlattenToSingleFolder {get; set;}
```

## Return Value

True to save all files to the root directory of the Pack and Go destination folder, false to save the files to subfolders in the destination folder that mirror the current model's folder structure

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Pack and Go an Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_an_Assembly_Example_VB.htm)
- [Pack and Go an Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_an_Assembly_Example_VBNET.htm)
- [Pack and Go an Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_an_Assembly_Example_CSharp.htm)

## See Also

- `IPackAndGo.SetSaveToName`
- `IPackAndGo.SetDocumentSaveToNames`
- `IPackAndGo.ISetDocumentSaveToNames`
