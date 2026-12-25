---
type: property
interface: IPrimaryMemberPointLengthFeatureData
member: ReverseDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IPrimaryMemberPointLengthFeatureData.ReverseDirection

Gets and sets whether to reverse the length of this structure system member.

## Signature

```csharp
System.Boolean ReverseDirection {get; set;}
```

## Return Value

True to reverse the member direction, false to not

## Remarks

This property is valid only if IPrimaryMemberPointLengthFeatureData::EndCondition is swPrimaryMemberPointLengthEndCondition_e.swPrimaryMemberPointLengthEndCondition_Length.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IPrimaryMemberPointLengthFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberPointLengthFeatureData.html)
