---
type: method
interface: IPrimaryMemberRefPlaneFeatureData
member: GetReferenceLocations
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IPrimaryMemberRefPlaneFeatureData.GetReferenceLocations

Gets the position reference(s) used to create this structure system member.

## Signature

```csharp
System.Object GetReferenceLocations()
```

## Return Value

Array of parallel IRefPlanes and/or IFace2s

## Remarks

The parallel entities returned by this method can be parallel or non-parallel to the start and end reference entities.

The number of members created = (IPrimaryMemberRefPlaneFeatureData::GetReferenceAxes * IPrimaryMemberRefPlaneFeatureData::GetReferenceLocations)

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
