---
type: method
interface: ISMCornerReliefData
member: GetFaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features, geometry]
---

# ISMCornerReliefData.GetFaces

Gets the faces used to create this sheet metal corner.

## Signature

```csharp
void GetFaces(out System.Object Face1, out System.Object Face2, out System.Object Face3)
```

## Parameters

- `Face1` (System.Object): First IFace2 that defines this two- or three-bend corner
- `Face2` (System.Object): Second IFace2 that defines this two- or three-bend corner
- `Face3` (System.Object): Third IFace2 that defines this three-bend corner; valid only if ICornerReliefFeatureData::CornerReliefBendType is swCornerReliefBendType_e.swCornerReliefBendType_ThreeBend; specify null or Nothing for a two-bend corner

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [ICornerReliefFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerReliefFeatureData.html)
