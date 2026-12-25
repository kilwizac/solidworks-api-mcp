---
type: property
interface: IImportIgesData
member: CurvesAsSketches
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP3
categories: [documents, file-io, sketches]
readonly: false
---

# IImportIgesData.CurvesAsSketches

Gets or sets whether the curves are imported as sketches or reference curve features.

## Signature

```csharp
System.Boolean CurvesAsSketches {get; set;}
```

## Return Value

True to import curves as sketches, false to import curves as reference curve features

## Remarks

IImportIgesData::IncludeCurves must be set to true for this property to have an effect.

## Availability

SOLIDWORKS 2005 SP3, Revision Number 13.3

## Examples

- [Specify IGES Levels and Values, Then Import IGES File (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values_Then_Import_IGES_File_Example_CSharp.htm)
- [Specify IGES Levels and Values, Then Import IGES File (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values_Then_Import_IGES_File_Example_VBNET.htm)
- [Specify IGES Levels and Values, Then Import IGES File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values,_Then_Import_IGES_File_Example_VB.htm)
