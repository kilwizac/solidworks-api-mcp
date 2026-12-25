---
type: method
interface: IDimXpertPatternFeature
member: IGetSubFeatures
returns: DimXpertFeature
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertPatternFeature.IGetSubFeatures

Gets all of the sub-features of this DimXpert pattern feature.

## Signature

```csharp
DimXpertFeature IGetSubFeatures(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of sub-features in this DimXpert pattern feature

## Return Value

- in-process, unmanaged C++: Pointer to an array of IDimXpertFeature
- VBA, VB.NET, C#, and C++/CLI: Not supported

## Remarks

This method returns all sub-features of the pattern feature. All of the sub-features returned by this method do not appear on the DimXpertManager tab of the Management Panel. Functional geometry sub-features such as planes and cylinders that represent each individual face of a part are for internal use only. These sub-features do not appear in the DimXpertManager tree. However, manufacturing sub-features that are significant for downstream machining and inspection of the pattern do appear in the DimXpertManager tree.

For example, the sub-features of a simple hole are related to functional geometry and are not listed in the DimXpertManager tree. However, the sub-features of a hole pattern are manufacturing features (e.g., simple holes) that are significant for downstream processes. These manufacturing features are listed in the DimXpertManager tree.

See In-process Methods for details about this type of method.

Before calling this method, call IDimXpertPatternFeature::GetSubFeatureCount to get the value for the Count parameter.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
