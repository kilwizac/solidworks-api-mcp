---
type: property
interface: IPartialEdgeFilletData
member: StartCondition
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, geometry]
readonly: true
---

# IPartialEdgeFilletData.StartCondition

Gets the type of start condition for this partial edge fillet.

## Signature

```csharp
System.Int32 StartCondition {get;}
```

## Return Value

Start condition as defined in swSimpleFilletPartialEdgeCondition_e

## Remarks

To modify the start condition of the fillet after creation, you must call IPartialEdgeFilletData::SetPartialFilletParameters.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IPartialEdgeFilletData.EndCondition`
- `IPartialEdgeFilletData.DistanceOffsetStart`
- `IPartialEdgeFilletData.PercentOffsetStart`
- `IPartialEdgeFilletData.ReferenceOffsetStart`
