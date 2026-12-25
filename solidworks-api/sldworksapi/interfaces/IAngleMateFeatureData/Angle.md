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

SOLIDWORKS 2018 SP0 and later

## Examples

- [IAngleMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAngleMateFeatureData.html)

## See Also

- `IAngleMateFeatureData.MinimumAngle`
- `IAngleMateFeatureData.MaximumAngle`
