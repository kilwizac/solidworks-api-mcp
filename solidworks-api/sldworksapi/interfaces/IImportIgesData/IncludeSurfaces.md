---
type: property
interface: IImportIgesData
member: IncludeSurfaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP3
categories: [documents, file-io]
readonly: false
---

# IImportIgesData.IncludeSurfaces

Gets or sets whether to import surfaces.

## Signature

```csharp
System.Boolean IncludeSurfaces {get; set;}
```

## Return Value

True to import surfaces, false to not

## Remarks

To import curves, use IImportIgesData::IncludeCurves and IImportIgesData::CurvesAsSketches.

## Availability

SOLIDWORKS 2005 SP3, Revision Number 13.3

## Examples

- [Specify IGES Levels and Values, Then Import IGES File (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values_Then_Import_IGES_File_Example_CSharp.htm)
- [Specify IGES Levels and Values, Then Import IGES File (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values_Then_Import_IGES_File_Example_VBNET.htm)
- [Specify IGES Levels and Values, Then Import IGES File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values,_Then_Import_IGES_File_Example_VB.htm)

## See Also

- `IImportIgesData.ProcessByLevel`
