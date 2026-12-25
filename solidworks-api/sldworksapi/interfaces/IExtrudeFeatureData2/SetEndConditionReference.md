---
type: method
interface: IExtrudeFeatureData2
member: SetEndConditionReference
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IExtrudeFeatureData2.SetEndConditionReference

Sets the reference entity that defines the end condition in a forward or reverse direction.

## Signature

```csharp
void SetEndConditionReference(System.Boolean Forward, System.Object PDisp)
```

## Parameters

- `Forward` (System.Boolean): True for forward direction, false for reverse
- `PDisp` (System.Object): Pointer to the reference entity

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IExtrudeFeatureData2.GetEndConditionReference`
- `IExtrudeFeatureData2.GetEndCondition`
- `IExtrudeFeatureData2.SetEndCondition`
