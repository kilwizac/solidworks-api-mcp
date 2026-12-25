---
type: property
interface: IImportIgesData
member: IncludeCurves
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP3
categories: [documents, file-io]
readonly: false
---

# IImportIgesData.IncludeCurves

Gets or sets whether or not to import curves.

## Signature

```csharp
System.Boolean IncludeCurves {get; set;}
```

## Return Value

True to import curves, false to not

## Remarks

If this property is True, then you can use IImportIgesData::CurvesAsSketches to specify whether to import curves as sketches or as reference curve features.

Use IImportIgesData::IncludeSurfaces to indicate whether or not to import surfaces.

## Availability

SOLIDWORKS 2005 SP3, Revision Number 13.3

## Examples

- [Specify IGES Levels and Values, Then Import IGES File (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values_Then_Import_IGES_File_Example_CSharp.htm)
- [Specify IGES Levels and Values, Then Import IGES File (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values_Then_Import_IGES_File_Example_VBNET.htm)
- [Specify IGES Levels and Values, Then Import IGES File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values,_Then_Import_IGES_File_Example_VB.htm)
