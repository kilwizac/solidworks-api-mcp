---
type: property
interface: IAngleMateFeatureData
member: MinimumAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies, features]
readonly: false
---

# IAngleMateFeatureData.MinimumAngle

Gets or sets the minimum angle of this limit angle mate.

## Signature

```csharp
System.Double MinimumAngle {get; set;}
```

## Return Value

Minimum angle in radians

## Remarks

This property is valid only if IAngleMateFeatureData::IsAdvancedMate is set to true.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IAngleMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAngleMateFeatureData.html)

## See Also

- `IAngleMateFeatureData.Angle`
