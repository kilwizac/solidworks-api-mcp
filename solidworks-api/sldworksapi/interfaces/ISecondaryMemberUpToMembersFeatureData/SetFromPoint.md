---
type: method
interface: ISecondaryMemberUpToMembersFeatureData
member: SetFromPoint
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# ISecondaryMemberUpToMembersFeatureData.SetFromPoint

Sets the point from which to extend this secondary structure system up-to member.

## Signature

```csharp
System.Boolean SetFromPoint(System.Object Point)
```

## Parameters

- `Point` (System.Object): IVertex or ISketchPoint

## Remarks

This method is valid only if ISecondaryMemberUpToMembersFeatureData::MemberPointParametersType is set to swSecondaryMemberUpToMembersMemberPointParameters_e.swSecondaryMemberUpToMembersMemberPointParameters_FromPoint.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ISecondaryMemberBetweenPointsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISecondaryMemberBetweenPointsFeatureData.html)
