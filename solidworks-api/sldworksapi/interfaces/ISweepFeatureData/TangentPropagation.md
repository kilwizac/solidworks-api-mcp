---
type: property
interface: ISweepFeatureData
member: TangentPropagation
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.TangentPropagation

Gets or sets whether to propagate the sweep to the next tangent edge for this sweep feature.

## Signature

```csharp
System.Boolean TangentPropagation {get; set;}
```

## Return Value

True to propagate the sweep to the next tangent edge, false to cause the sweep to occur only on the selected edge; to propagate to the next edge, the next edge must be tangent to the current edge

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.EndTangencyType`
- `ISweepFeatureData.StartTangencyType`
- `ISweepFeatureData.MaintainTangency`
