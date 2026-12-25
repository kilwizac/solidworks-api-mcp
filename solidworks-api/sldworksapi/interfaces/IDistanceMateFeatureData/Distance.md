---
type: property
interface: IDistanceMateFeatureData
member: Distance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IDistanceMateFeatureData.Distance

Gets or sets the distance of this distance mate.

## Signature

```csharp
System.Double Distance {get; set;}
```

## Return Value

Distance between mates

## Remarks

If IDistanceMateFeatureData::IsAdvancedMate is true, then this property specifies the starting distance of this mate.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IDistanceMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IDistanceMateFeatureData.html)

## See Also

- `IDistanceMateFeatureData.MaximumDistance`
- `IDistanceMateFeatureData.MinimumDistance`
