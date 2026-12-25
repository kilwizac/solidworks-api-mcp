---
type: method
interface: IDimXpertPart
member: InsertBasicDimension
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2016 SP0
categories: [dimensions, parts]
---

# IDimXpertPart.InsertBasicDimension

Inserts a basic dimension.

## Signature

```csharp
System.Boolean InsertBasicDimension(DimXpertDimensionOption Option)
```

## Parameters

- `Option` (DimXpertDimensionOption): IDimXpertDimensionOption

## Return Value

True if the basic dimension is created, false if not

## Remarks

A DimXpert basic dimension is the distance or angle between selected reference features.

Before calling this method:
1. Call IDimXpertPart::GetDimOption to get an instance of IDimXpertDimensionOption.
2. Set:
   - IDimXpertDimensionOption::TextPosition or IDimXpertDimensionOption::DimensionPositionOption (if both are set, only DimensionPositionOption is in force) for distance-between dimensions.
   - IDimXpertDimensionOption::TextPosition for angle-between dimensions.
3. Populate Option with the instance of IDimXpertDimensionOption.
4. Multi-select reference features using IModelDocExtension::SelectByID2:
   1. Origin feature (Append = false)
   2. Tolerance feature (Append = true)

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Insert Basic Dimension (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Basic_Dimension_Example_VB.htm)
- [Insert Basic Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Basic_Dimension_Example_VBNET.htm)
- [Insert Basic Dimension (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Basic_Dimension_Example_CSharp.htm)

## See Also

- `IDimXpertPart.InsertDatum`
- `IDimXpertPart.InsertLocationDimension`
- `IDimXpertPart.InsertPattern`
- `IDimXpertPart.InsertSizeDimension`
- `IDimXpertPart.AutoDimensionScheme`
- `IDimXpertPart.InsertAngleDimension`
