---
type: method
interface: ICornerReliefFeatureData
member: GetCorners
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# ICornerReliefFeatureData.GetCorners

Gets all corners of the specified type in this corner relief feature.

## Signature

```csharp
System.Object GetCorners(System.Int32 CornerReliefType)
```

## Parameters

- `CornerReliefType` (System.Int32): Corner relief type as defined by swCornerReliefType_e

## Return Value

Array of ISMCornerReliefDatas

## Remarks

If CornerReliefType is specified with -1, then this method retrieves corners of all types.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [ICornerReliefFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerReliefFeatureData.html)
