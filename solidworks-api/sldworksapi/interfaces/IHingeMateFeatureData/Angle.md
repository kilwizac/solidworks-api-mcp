---
type: property
interface: IHingeMateFeatureData
member: Angle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# IHingeMateFeatureData.Angle

Gets or sets the nominal angle between two selected faces.

## Signature

```csharp
System.Double Angle {get; set;}
```

## Return Value

Angle in radians

## Remarks

This property is valid only if IHingeMateFeatureData::AngleSelection is set to true.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IHingeMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IHingeMateFeatureData.html)

## See Also

- `IHingeMateFeatureData.MaxVal`
- `IHingeMateFeatureData.MinVal`
