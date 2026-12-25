---
type: method
interface: ISecondaryMemberSupportPlaneFeatureData
member: GetIntersectingObjectTypes
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# ISecondaryMemberSupportPlaneFeatureData.GetIntersectingObjectTypes

Gets the types of support plane entities used to create this secondary structure system member.

## Signature

```csharp
System.Object GetIntersectingObjectTypes()
```

## Return Value

Array of entities as defined by swSelectType_e:
- swSelFACES
- swSelREFFACES
- swSelDATUMPLANES

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
