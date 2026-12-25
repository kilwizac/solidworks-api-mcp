---
type: property
interface: IPartialEdgeFilletData
member: DistanceOffsetEnd
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, geometry]
readonly: true
---

# IPartialEdgeFilletData.DistanceOffsetEnd

Gets the offset distance from the end point for this partial edge fillet.

## Signature

```csharp
System.Double DistanceOffsetEnd {get;}
```

## Return Value

Distance offset from the end point

## Remarks

This property is valid only if IPartialEdgeFilletData::EndCondition is set to swSimpleFilletPartialEdgeCondition_e.PartialEdgeDistanceOffset.

To modify the end distance offset of the fillet after creation, you must call IPartialEdgeFilletData::SetPartialFilletParameters.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IPartialEdgeFilletData.DistanceOffsetStart`
