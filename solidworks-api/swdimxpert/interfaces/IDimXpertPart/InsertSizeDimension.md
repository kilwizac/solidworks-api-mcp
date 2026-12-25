---
type: method
interface: IDimXpertPart
member: InsertSizeDimension
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2011 SP0
categories: [dimensions, parts]
---

# IDimXpertPart.InsertSizeDimension

Inserts a size dimension for the selected face or edge.

## Signature

```csharp
System.Boolean InsertSizeDimension(DimXpertDimensionOption Option)
```

## Parameters

- `Option` (DimXpertDimensionOption): IDimXpertDimensionOption

## Return Value

True if size dimension is created, false if not

## Remarks

Before calling this method:
1. Call IDimXpertPart::GetDimOption to get an instance of IDimXpertDimensionOption.
2. Set IDimXpertDimensionOption::TextPosition and/or IDimXpertDimensionOption::FeatureSelectorOptions.
3. Populate Option with the instance of IDimXpertDimensionOption.
4. Select a face or edge.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get and Set Size Dimension (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Size_Dimension_Example_CSharp.htm)
- [Get and Set Size Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Size_Dimension_Example_VBNET.htm)
- [Get and Set Size Dimension (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Size_Dimension_Example_VB.htm)

## See Also

- `IDimXpertPart.AutoDimensionScheme`
- `IDimXpertPart.InsertBasicDimension`
- `IDimXpertPart.InsertDatum`
- `IDimXpertPart.InsertLocationDimension`
- `IDimXpertPart.InsertPattern`
