---
type: method
interface: IPrimaryMemberRefPlaneFeatureData
member: GetStartAndEndReferences
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IPrimaryMemberRefPlaneFeatureData.GetStartAndEndReferences

Gets the start and end reference entities that are used to define the length of this structure system member.

## Signature

```csharp
System.Object GetStartAndEndReferences()
```

## Return Value

Array of two parallel entities (IRefPlanes and/or IFace2s)

## Remarks

The parallel entities returned by this method must be perpendicular and intersect the reference axes.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
