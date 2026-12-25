---
type: method
interface: IDimXpertIntersectPlaneFeature
member: GetFeatures
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertIntersectPlaneFeature.GetFeatures

Gets the DimXpert features that intersect on this DimXpert intersect plane.

## Signature

```csharp
System.Boolean GetFeatures(out DimXpertFeature Feature1, out DimXpertFeature Feature2)
```

## Parameters

- `Feature1` (DimXpertFeature): IDimXpertFeature
- `Feature2` (DimXpertFeature): IDimXpertFeature

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Intersect Features Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Intersect_Features_Example_VB.htm)
- [Get DimXpert Intersect Features Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Intersect_Features_Example_VBNET.htm)
