---
type: method
interface: IDimXpertFeature
member: GetAppliedFeatures
returns: System.Object
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertFeature.GetAppliedFeatures

Gets all of the features that this DimXpert feature applies to.

## Signature

```csharp
System.Object GetAppliedFeatures()
```

## Return Value

Array of IDimXpertFeatures

## Remarks

Applied features of a DimXpertFeature are its many parents in the feature tree of the DimXpertManager tab of the Management Panel. A single DimXpertFeature can have many applied features.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Feature Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VB.htm)
- [Get DimXpert Feature Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VBNET.htm)
