---
type: method
interface: IPrimaryMemberRefPlaneFeatureData
member: GetReferenceAxes
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IPrimaryMemberRefPlaneFeatureData.GetReferenceAxes

Gets the direction reference(s) used to create this structure system member.

## Signature

```csharp
System.Object GetReferenceAxes()
```

## Return Value

Array of parallel IRefPlanes and/or IFace2s

## Remarks

The parallel entities returned by this method must be perpendicular to and intersect the start and end references.

The number of members created = (IPrimaryMemberRefPlaneFeatureData::GetReferenceAxes * IPrimaryMemberRefPlaneFeatureData::GetReferenceLocations)

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
