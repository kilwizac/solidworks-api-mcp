---
type: method
interface: IDimXpertFeature
member: IGetAppliedFeatures
returns: DimXpertFeature
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertFeature.IGetAppliedFeatures

Gets all of the features that this DimXpert feature applies to.

## Signature

```csharp
DimXpertFeature IGetAppliedFeatures(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of parent features in the DimXpertManager tree that this feature applies to

## Return Value

- in-process, unmanaged C++: Pointer to an array of IDimXpertFeature
- VBA, VB.NET, C#, and C++/CLI: Not supported

## Remarks

Applied features of a DimXpertFeature are its many parents in the feature tree of the DimXpertManager tab of the Management Panel. A single DimXpertFeature can have many applied features.

See In-process Methods for details about this type of method.

Before calling this method, call IDimXpertFeature::GetAppliedFeatureCount to get the value for the Count parameter.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
