---
type: property
interface: IPartialEdgeFilletData
member: PercentOffsetStart
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, geometry]
readonly: true
---

# IPartialEdgeFilletData.PercentOffsetStart

Gets the percentage offset from the start point for this partial edge fillet.

## Signature

```csharp
System.Double PercentOffsetStart {get;}
```

## Return Value

0.0 <= percentage offset from the start point < 100.0

## Remarks

This property is valid only if IPartialEdgeFilletData::StartCondition is swSimpleFilletPartialEdgeCondition_e.PartialEdgePercentOffset.

To modify the start percent offset of the fillet after creation, you must call IPartialEdgeFilletData::SetPartialFilletParameters.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IPartialEdgeFilletData.PercentOffsetEnd`
