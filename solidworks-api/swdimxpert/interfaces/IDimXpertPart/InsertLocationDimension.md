---
type: method
interface: IDimXpertPart
member: InsertLocationDimension
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2011 SP0
categories: [dimensions, parts]
---

# IDimXpertPart.InsertLocationDimension

Inserts a linear or angular location dimension between a selected feature and its locating feature.

## Signature

```csharp
System.Boolean InsertLocationDimension(DimXpertDimensionOption Option)
```

## Parameters

- `Option` (DimXpertDimensionOption): IDimXpertDimensionOption or Null to dimension the location of the face along an axis normal to the locating feature and to place the dimension text at a default position

## Return Value

True if location dimension is created, false if not

## Remarks

Before calling this method:
1. Call IDimXpertPart::GetDimOption to get an instance of IDimXpertDimensionOption.
2. For distance-between dimensions, set IDimXpertDimensionOption::TextPosition or IDimXpertDimensionOption::DimensionPositionOption (if both are set, only DimensionPositionOption is in force). For angle-between dimensions, set IDimXpertDimensionOption::TextPosition.
3. Populate Option with the instance of IDimXpertDimensionOption.
4. Multi-select:
   1. Origin Feature
   2. Tolerance (locating) Feature

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get and Set Location Dimension (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Location_Dimension_Example_CSharp.htm)
- [Get and Set Location Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Location_Dimension_Example_VBNET.htm)
- [Get and Set Location Dimension (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Location_Dimension_Example_VB.htm)

## See Also

- `IDimXpertPart.AutoDimensionScheme`
- `IDimXpertPart.InsertBasicDimension`
- `IDimXpertPart.InsertDatum`
- `IDimXpertPart.InsertPattern`
- `IDimXpertPart.InsertSizeDimension`
