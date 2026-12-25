---
type: property
interface: IPrimaryMemberPointLengthFeatureData
member: EndPlane
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IPrimaryMemberPointLengthFeatureData.EndPlane

Gets and sets the end plane of this structure system member.

## Signature

```csharp
System.Object EndPlane {get; set;}
```

## Return Value

IRefPlane

## Remarks

This property is valid only if IPrimaryMemberPointLengthFeatureData::EndCondition is swPrimaryMemberPointLengthEndCondition_e.swPrimaryMemberPointLengthEndCondition_UpToPlane.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
