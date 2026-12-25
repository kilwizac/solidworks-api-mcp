---
type: method
interface: IRevolveFeatureData2
member: SetRevolutionAngle
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IRevolveFeatureData2.SetRevolutionAngle

Sets the angle of the revolve feature in Direction 1 or Direction 2.

## Signature

```csharp
void SetRevolutionAngle(System.Boolean Forward, System.Double Angle)
```

## Parameters

- `Forward` (System.Boolean): True sets the angle in Direction 1, false sets the angle in Direction 2
- `Angle` (System.Double): Angle of revolution

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IRevolveFeatureData2.GetRevolutionAngle`
- `IRevolveFeatureData2.ReverseDirection`
