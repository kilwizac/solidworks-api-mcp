---
type: property
interface: IPartialEdgeFilletData
member: EndCondition
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, geometry]
readonly: true
---

# IPartialEdgeFilletData.EndCondition

Gets the type of end condition for this partial edge fillet.

## Signature

```csharp
System.Int32 EndCondition {get;}
```

## Return Value

End condition as defined in swSimpleFilletPartialEdgeCondition_e

## Remarks

To modify the end condition of the fillet after creation, you must call IPartialEdgeFilletData::SetPartialFilletParameters.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IPartialEdgeFilletData.StartCondition`
- `IPartialEdgeFilletData.DistanceOffsetEnd`
- `IPartialEdgeFilletData.PercentOffsetEnd`
- `IPartialEdgeFilletData.ReferenceOffsetEnd`
