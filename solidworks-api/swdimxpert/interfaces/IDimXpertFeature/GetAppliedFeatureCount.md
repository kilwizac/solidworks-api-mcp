---
type: method
interface: IDimXpertFeature
member: GetAppliedFeatureCount
returns: System.Int32
docset: swdimxpert
deprecated: false
since_version: unknown
categories: [features]
---

# IDimXpertFeature.GetAppliedFeatureCount

Gets the number of features that this DimXpert feature applies to.

## Signature

```csharp
System.Int32 GetAppliedFeatureCount()
```

## Return Value

Number of features that this feature applies to

## Remarks

Applied features of a DimXpertFeature are its many parents in the feature tree of the DimXpertManager tab of the Management Panel. A single DimXpertFeature can have many applied features.

## Examples

- [Get DimXpert Feature Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VB.htm)
- [Get DimXpert Feature Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VBNET.htm)
