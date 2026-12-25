---
type: method
interface: ICornerReliefFeatureData
member: AddNewCorner
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# ICornerReliefFeatureData.AddNewCorner

Adds a corner with the specified parameters to this sheet metal corner relief feature.

## Signature

```csharp
System.Int32 AddNewCorner(System.Object Face1, System.Object Face2, System.Object Face3, System.Int32 ReliefType, out System.Object Corner)
```

## Parameters

- `Face1` (System.Object): First IFace2 that defines this two- or three-bend corner
- `Face2` (System.Object): Second IFace2 that defines this two- or three-bend corner
- `Face3` (System.Object): Third IFace2 that defines this three-bend corner; valid only if ICornerReliefFeatureData::CornerReliefBendType is swCornerReliefBendType_e.swCornerReliefBendType_ThreeBend; specify null or Nothing for a two-bend corner
- `ReliefType` (System.Int32): Corner relief type as defined by swCornerReliefType_e
- `Corner` (System.Object): ISMCornerReliefData

## Return Value

Error code as defined by swCornerReliefError_e

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
