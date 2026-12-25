---
type: method
interface: ISecondaryMemberBetweenPointsFeatureData
member: SetMemberPairs
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# ISecondaryMemberBetweenPointsFeatureData.SetMemberPairs

Sets the primary structure system members that pair together to create this secondary structure system member.

## Signature

```csharp
System.Boolean SetMemberPairs(System.Object Pairs)
```

## Parameters

- `Pairs` (System.Object): Array of IStructureSystemMemberFeatureDatas

## Return Value

True if member pairs successfully set, false if not

## Remarks

During editing, Pairs can contain only two objects.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [ISecondaryMemberBetweenPointsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISecondaryMemberBetweenPointsFeatureData.html)
