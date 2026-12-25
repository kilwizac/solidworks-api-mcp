---
type: property
interface: IStructureSystemMemberProfile
member: OffsetPiercePoint
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IStructureSystemMemberProfile.OffsetPiercePoint

Gets and sets whether to offset the pierce point of this member profile.

## Signature

```csharp
System.Boolean OffsetPiercePoint {get; set;}
```

## Return Value

True to offset the pierce point, false to not

## Remarks

If this property is true, use IStructureSystemMemberProfile::OffsetPiercePointHorizontalAxis and IStructureSystemMemberProfile::OffsetPiercePointVerticalAxis to specify the offsets.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
