---
type: method
interface: ISurfRevolveFeatureData
member: GetRevolutionAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfRevolveFeatureData.GetRevolutionAngle

Gets the angle for this surface revolve feature in Direction 1 or Direction 2.

## Signature

```csharp
System.Double GetRevolutionAngle(System.Boolean Forward)
```

## Parameters

- `Forward` (System.Boolean): True gets the angle in Direction 1, false gets the angle in Direction 2

## Return Value

Angle of the revolution

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfRevolveFeatureData.SetRevolutionAngle`
