---
type: method
interface: IPrimaryMemberRefPlaneFeatureData
member: SetReferenceAxes
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IPrimaryMemberRefPlaneFeatureData.SetReferenceAxes

Sets the direction reference(s) for this structure system member.

## Signature

```csharp
System.Boolean SetReferenceAxes(System.Object RetEntities)
```

## Parameters

- `RetEntities` (System.Object): Array of parallel IRefPlanes and/or IFace2s

## Return Value

True if reference axes successfully set, false if not

## Remarks

The number of members created = (IPrimaryMemberRefPlaneFeatureData::GetReferenceAxes * IPrimaryMemberRefPlaneFeatureData::GetReferenceLocations)

During:
- creation, you can set any number of entities that are intersecting with the start and end reference (IPrimaryMemberRefPlaneFeatureData::GetStartAndEndReferences).
- editing, you can set only one entity that intersects with the start and end reference.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IPrimaryMemberRefPlaneFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberRefPlaneFeatureData.html)
