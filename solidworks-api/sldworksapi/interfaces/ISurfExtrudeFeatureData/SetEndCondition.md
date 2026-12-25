---
type: method
interface: ISurfExtrudeFeatureData
member: SetEndCondition
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfExtrudeFeatureData.SetEndCondition

Sets the end condition of this extruded surface in the forward or reverse direction.

## Signature

```csharp
void SetEndCondition(System.Boolean Forward, System.Int32 EndCondition)
```

## Parameters

- `Forward` (System.Boolean): True sets the end condition in the forward direction, false sets it in the reverse direction
- `EndCondition` (System.Int32): End condition as defined in swEndConditions_e

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfExtrudeFeatureData.GetEndCondition`
