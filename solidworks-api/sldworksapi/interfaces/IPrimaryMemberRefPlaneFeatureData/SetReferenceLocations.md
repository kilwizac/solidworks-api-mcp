---
type: method
interface: IPrimaryMemberRefPlaneFeatureData
member: SetReferenceLocations
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IPrimaryMemberRefPlaneFeatureData.SetReferenceLocations

Gets the location reference(s) used to create this structure system member.

## Signature

```csharp
System.Boolean SetReferenceLocations(System.Object RetEntities)
```

## Parameters

- `RetEntities` (System.Object): Array of parallel IRefPlanes and/or IFace2s

## Return Value

True if location references successfully set, false if not

## Remarks

The number of members created = (IPrimaryMemberRefPlaneFeatureData::GetReferenceAxes * IPrimaryMemberRefPlaneFeatureData::GetReferenceLocations)

During:
- creation, you can set any number of entities that are intersecting with the start and end references and at least one reference axis entity.
- editing, you can set only one entity that is intersecting with the start and end refereces and one reference axis entity.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IPrimaryMemberRefPlaneFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberRefPlaneFeatureData.html)
