---
type: property
interface: IStructureSystemMemberProfile
member: OffsetPiercePointHorizontalAxisFlip
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IStructureSystemMemberProfile.OffsetPiercePointHorizontalAxisFlip

Gets and sets whether to reverse the offset value of the pierce point in the horizontal direction.

## Signature

```csharp
System.Boolean OffsetPiercePointHorizontalAxisFlip {get; set;}
```

## Return Value

True to flip the horizontal offset, false to not

## Remarks

This property is valid only if IStructureSystemMemberProfile::OffsetPiercePoint is set to true.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
