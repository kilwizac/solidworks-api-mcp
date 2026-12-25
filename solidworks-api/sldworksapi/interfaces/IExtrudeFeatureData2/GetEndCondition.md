---
type: method
interface: IExtrudeFeatureData2
member: GetEndCondition
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IExtrudeFeatureData2.GetEndCondition

Gets the type of end condition of this extrusion feature for forward or reverse direction.

## Signature

```csharp
System.Int32 GetEndCondition(System.Boolean Forward)
```

## Parameters

- `Forward` (System.Boolean): True for forward direction, false for reverse

## Return Value

End condition type as defined in swEndConditions_e

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IExtrudeFeatureData2.GetEndConditionReference`
- `IExtrudeFeatureData2.SetEndCondition`
- `IExtrudeFeatureData2.SetEndConditionReference`
