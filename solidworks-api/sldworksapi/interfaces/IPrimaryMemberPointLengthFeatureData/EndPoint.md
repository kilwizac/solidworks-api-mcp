---
type: property
interface: IPrimaryMemberPointLengthFeatureData
member: EndPoint
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IPrimaryMemberPointLengthFeatureData.EndPoint

Gets and sets the end point of this structure system member.

## Signature

```csharp
System.Object EndPoint {get; set;}
```

## Return Value

ISketchPoint

## Remarks

This property is valid only if IPrimaryMemberPointLengthFeatureData::EndCondition is swPrimaryMemberPointLengthEndCondition_e.swPrimaryMemberPointLengthEndCondition_UpToPoint.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
