---
type: property
interface: ISecondaryMemberUpToMembersFeatureData
member: MemberPointParametersType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
readonly: false
---

# ISecondaryMemberUpToMembersFeatureData.MemberPointParametersType

Gets or sets the point parameter used to create this secondary structure system up-to member.

## Signature

```csharp
System.Int32 MemberPointParametersType {get; set;}
```

## Return Value

Point parameter as defined by swSecondaryMemberUpToMembersMemberPointParameters_e

## Remarks

The setter of this method is valid only during creation. As in the user interface, you cannot change the member point parameters type after the secondary structure system member is created.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ISecondaryMemberBetweenPointsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISecondaryMemberBetweenPointsFeatureData.html)
