---
type: method
interface: ICornerReliefFeatureData
member: CollectAllCorners
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# ICornerReliefFeatureData.CollectAllCorners

Creates corners, all with the specified relief, in a selected sheet-metal body.

## Signature

```csharp
System.Int32 CollectAllCorners(System.Int32 ReliefType, out System.Object Corners)
```

## Parameters

- `ReliefType` (System.Int32): Corner relief type as defined by swCornerReliefType_e
- `Corners` (System.Object): Array of ISMCornerReliefDatas

## Return Value

Error code as defined by swCornerReliefError_e

## Remarks

Before calling this method, call ICornerReliefFeatureData::SetBodyScope.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [ICornerReliefFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerReliefFeatureData.html)
