---
type: method
interface: ICircularPatternFeatureData
member: GetAxisType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
---

# ICircularPatternFeatureData.GetAxisType

Gets the type of geometry used to determine the direction of this circular pattern.

## Signature

```csharp
System.Int32 GetAxisType()
```

## Return Value

Geometry type used to create the circular pattern:
- 0 = reference axis
- 1 = edge
- 2 = dimension
- 3 = sketch line

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ICircularPatternFeatureData.Axis`
