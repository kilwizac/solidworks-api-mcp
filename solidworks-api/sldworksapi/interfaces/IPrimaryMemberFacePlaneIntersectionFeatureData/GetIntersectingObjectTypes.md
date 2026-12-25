---
type: method
interface: IPrimaryMemberFacePlaneIntersectionFeatureData
member: GetIntersectingObjectTypes
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features, geometry]
---

# IPrimaryMemberFacePlaneIntersectionFeatureData.GetIntersectingObjectTypes

Gets the types of entities that intersect with parameter faces of this structure system member.

## Signature

```csharp
System.Object GetIntersectingObjectTypes()
```

## Return Value

Array of intersecting object types as defined by swSelectType_e:
- swSelFACES
- swSelREFFACES
- swSelDATUMPLANES

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
