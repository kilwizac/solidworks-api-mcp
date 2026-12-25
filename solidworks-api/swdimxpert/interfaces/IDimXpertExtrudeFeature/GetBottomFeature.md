---
type: method
interface: IDimXpertExtrudeFeature
member: GetBottomFeature
returns: DimXpertFeature
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertExtrudeFeature.GetBottomFeature

Gets the bottom DimXpert feature for this DimXpert extrude.

## Signature

```csharp
DimXpertFeature GetBottomFeature()
```

## Return Value

IDimXpertFeature

## Remarks

Only blind extrudes have bottom features. The bottom feature of a blind extrude is usually a DimXpert plane feature.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Extrude Feature Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Extrude_Feature_Example_VB.htm)
- [Get DimXpert Extrude Feature Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Extrude_Feature_Example_VBNET.htm)
