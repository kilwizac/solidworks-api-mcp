---
type: method
interface: ISecondaryMemberSupportPlaneFeatureData
member: SetIntersectingPlanesAndFaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features, geometry]
---

# ISecondaryMemberSupportPlaneFeatureData.SetIntersectingPlanesAndFaces

Sets the planar entities that intersect the primary structure system member pairs used to create this secondary structure system member.

## Signature

```csharp
System.Boolean SetIntersectingPlanesAndFaces(System.Object RefArray)
```

## Parameters

- `RefArray` (System.Object): Array of IRefPlanes, ISurfaces, and/or IFace2s

## Return Value

True if intersecting planes and faces successfully set, false if not

## Remarks

During editing, RefArray can hold only one entity.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [ISecondaryMemberBetweenPointsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISecondaryMemberBetweenPointsFeatureData.html)
