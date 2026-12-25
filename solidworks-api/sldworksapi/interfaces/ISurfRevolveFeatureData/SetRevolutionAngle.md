---
type: method
interface: ISurfRevolveFeatureData
member: SetRevolutionAngle
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfRevolveFeatureData.SetRevolutionAngle

Sets the angle for this surface revolve feature in Direction 1 or Direction 2.

## Signature

```csharp
void SetRevolutionAngle(System.Boolean Forward, System.Double Angle)
```

## Parameters

- `Forward` (System.Boolean): True sets the angle in Direction 1, false sets the angle in Direction 2
- `Angle` (System.Double): Angle of the revolution

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfRevolveFeatureData.GetRevolutionAngle`
