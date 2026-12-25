---
type: property
interface: IAngleMateFeatureData
member: Angle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies, features]
readonly: false
---

# IAngleMateFeatureData.Angle

Gets or sets the angle of this angle mate.

## Signature

```csharp
System.Double Angle {get; set;}
```

## Return Value

Angle in radians

## Remarks

If IAngleMateFeatureData::IsAdvancedMate is true, then this property specifies the starting angle of this mate.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

See the IAngleMateFeatureData examples.

## See Also

- `IAngleMateFeatureData.MinimumAngle`
- `IAngleMateFeatureData.MaximumAngle`
