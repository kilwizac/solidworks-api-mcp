---
type: method
interface: IDimXpertDistanceBetweenDimTol
member: GetOriginFeature
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertDistanceBetweenDimTol.GetOriginFeature

Gets the origin feature for this DimXpert distance-between dimension tolerance.

## Signature

```csharp
System.Boolean GetOriginFeature(out DimXpertFeature Feature, out swDimXpertDistanceFosUsage_e FosUsage)
```

## Parameters

- `Feature` (DimXpertFeature): IDimXpertFeature
- `FosUsage` (swDimXpertDistanceFosUsage_e): Feature of size usage as defined in swDimXpertDistanceFosUsage_e

## Return Value

True if the method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get and Set Location Dimension Example (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Location_Dimension_Example_CSharp.htm)
- [Get and Set Location Dimension Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Location_Dimension_Example_VBNET.htm)
- [Get and Set Location Dimension Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Location_Dimension_Example_VB.htm)
- [Get DimXpert Tolerance2 Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance2_Example_VB.htm)
- [Get DimXpert Tolerance2 Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance2_Example_VBNET.htm)
