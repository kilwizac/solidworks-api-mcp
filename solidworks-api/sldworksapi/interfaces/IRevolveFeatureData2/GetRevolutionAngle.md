---
type: method
interface: IRevolveFeatureData2
member: GetRevolutionAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IRevolveFeatureData2.GetRevolutionAngle

Gets the angle of the revolve feature in Direction 1 or Direction 2.

## Signature

```csharp
System.Double GetRevolutionAngle(System.Boolean Forward)
```

## Parameters

- `Forward` (System.Boolean): True gets the angle in Direction 1, false gets the angle in Direction 2

## Return Value

Angle of revolution

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IRevolveFeatureData2.SetRevolutionAngle`
- `IRevolveFeatureData2.ReverseDirection`
