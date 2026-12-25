---
type: method
interface: IPrimaryMemberFacePlaneIntersectionFeatureData
member: SetIntersectingPlanesAndFaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features, geometry]
---

# IPrimaryMemberFacePlaneIntersectionFeatureData.SetIntersectingPlanesAndFaces

Sets the planes, surfaces, and faces that intersect with parameter faces of this structure system member.

## Signature

```csharp
System.Boolean SetIntersectingPlanesAndFaces(System.Object RefList)
```

## Parameters

- `RefList` (System.Object): Array of IRefPlanes, ISurfaces, and/or IFace2s that intersect with parameter faces

## Return Value

True if intersecting objects successfully set, false if not

## Remarks

Entities passed should intersect with at least one entity returned by IPrimaryMemberFacePlaneIntersectionFeatureData::GetParameterFaces.

At edit time, you can set only one intersecting entity.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IPrimaryMemberFacePlaneIntersectionFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberFacePlaneIntersectionFeatureData.html)
