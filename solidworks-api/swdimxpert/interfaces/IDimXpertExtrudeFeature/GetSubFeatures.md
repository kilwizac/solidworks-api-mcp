---
type: method
interface: IDimXpertExtrudeFeature
member: GetSubFeatures
returns: System.Object
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertExtrudeFeature.GetSubFeatures

Gets all of the sub-features of this DimXpert extrude.

## Signature

```csharp
System.Object GetSubFeatures()
```

## Return Value

Array of IDimXpertFeatures

## Remarks

This method returns all sub-features of this extrude feature. All of the sub-features returned by this method do not appear on the DimXpertManager tab of the Management Panel. Functional geometry sub-features such as planes and cylinders that represent each individual face of a part are for internal use only. These sub-features do not appear in the DimXpertManager tree. However, manufacturing sub-features that are significant for downstream machining and inspection do appear in the DimXpertManager tree.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
