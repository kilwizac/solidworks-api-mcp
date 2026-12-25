---
type: property
interface: IPartialEdgeFilletData
member: DistanceOffsetStart
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, geometry]
readonly: true
---

# IPartialEdgeFilletData.DistanceOffsetStart

Gets the offset distance from the start point for this partial edge fillet.

## Signature

```csharp
System.Double DistanceOffsetStart {get;}
```

## Return Value

Distance offset from the start point

## Remarks

This property is valid only if IPartialEdgeFilletData::StartCondition is set to swSimpleFilletPartialEdgeCondition_e.PartialEdgeDistanceOffset.

To modify the start distance offset of the fillet after creation, you must call IPartialEdgeFilletData::SetPartialFilletParameters.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IPartialEdgeFilletData.DistanceOffsetEnd`
