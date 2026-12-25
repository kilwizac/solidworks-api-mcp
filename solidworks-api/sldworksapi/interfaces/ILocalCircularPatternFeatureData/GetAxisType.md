---
type: method
interface: ILocalCircularPatternFeatureData
member: GetAxisType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
---

# ILocalCircularPatternFeatureData.GetAxisType

Gets whether the circular axis is a reference axis, edge, or dimension for this circular component pattern feature.

## Signature

```csharp
System.Int32 GetAxisType()
```

## Return Value

Axis type used to create the circular pattern:
- 0 = reference axis
- 1 = edge
- 2 = dimension

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `ILocalCircularPatternFeatureData.Axis`
- `ILocalCircularPatternFeatureData.ReverseDirection`
