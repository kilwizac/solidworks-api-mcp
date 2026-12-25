---
type: property
interface: IDimXpertDimensionOption
member: DimensionPositionOption2
returns: System.Int32
docset: swdimxpert
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IDimXpertDimensionOption.DimensionPositionOption2

Gets and sets the reference axis with which to dimension the location of a face with respect to another locating feature.

## Signature

```csharp
System.Int32 DimensionPositionOption2 {get; set;}
```

## Return Value

Reference axis as defined in swDimXpertDimensionPositionOption_e

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

- [Get and Set Location Dimension (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Location_Dimension_Example_VB.htm)
- [Get and Set Location Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Location_Dimension_Example_VBNET.htm)
- [Get and Set Location Dimension (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Location_Dimension_Example_CSharp.htm)

## See Also

- `IDimXpertPart.InsertLocationDimension`
- `IDimXpertPart.InsertBasicDimension`
