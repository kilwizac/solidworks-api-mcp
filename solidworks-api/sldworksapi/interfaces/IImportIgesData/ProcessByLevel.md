---
type: property
interface: IImportIgesData
member: ProcessByLevel
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP3
categories: [documents, file-io]
readonly: false
---

# IImportIgesData.ProcessByLevel

Gets or sets whether to process surfaces together.

## Signature

```csharp
System.Boolean ProcessByLevel {get; set;}
```

## Return Value

True to process surfaces on the same IGES level together in their own folder in the FeatureManager design tree, false to process surfaces to level 0 and not put them in their own folder in the FeatureManager design tree

## Availability

SOLIDWORKS 2005 SP3, Revision Number 13.3

## Examples

- [Specify IGES Levels and Values, Then Import IGES File (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values_Then_Import_IGES_File_Example_CSharp.htm)
- [Specify IGES Levels and Values, Then Import IGES File (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values_Then_Import_IGES_File_Example_VBNET.htm)
- [Specify IGES Levels and Values, Then Import IGES File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values,_Then_Import_IGES_File_Example_VB.htm)

## See Also

- `IImportIgesData.SetLevels`
- `IImportIgesData.IncludeAllLevels`
- `IImportIgesData.IncludeOnlyLevels`
- `IImportIgesData.IncludeSurfaces`
