---
type: method
interface: IExtrudeFeatureData2
member: SetEndCondition
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IExtrudeFeatureData2.SetEndCondition

Sets the end condition type of the extrusion feature for the forward or reverse direction.

## Signature

```csharp
void SetEndCondition(System.Boolean Forward, System.Int32 EndCondition)
```

## Parameters

- `Forward` (System.Boolean): True for forward direction, false for reverse
- `EndCondition` (System.Int32): End condition type as defined in swEndConditions_e

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IExtrudeFeatureData2.SetEndConditionReference`
- `IExtrudeFeatureData2.GetEndCondition`
- `IExtrudeFeatureData2.GetEndConditionReference`
- `IExtrudeFeatureData2.SetDepth`
