---
type: property
interface: ISimpleFilletFeatureData2
member: CurvatureContinuous
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ISimpleFilletFeatureData2.CurvatureContinuous

Gets or sets whether to create a smoother curvature between adjacent surfaces for this simple fillet feature.

## Signature

```csharp
System.Boolean CurvatureContinuous {get; set;}
```

## Return Value

True to make curvatures continuous, false to not

## Remarks

This property overrides any ISimpleFilletFeatureData2::ConicTypeForCrossSectionProfile setting. Curvature continuous fillets are smoother than standard fillets because there is no jump in curvature at the boundary.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [ISimpleFilletFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISimpleHoleFeatureData2.html)

## See Also

- `ISimpleFilletFeatureData2.GetHoldLineCount`
- `ISimpleFilletFeatureData2.IGetHoldLines`
- `ISimpleFilletFeatureData2.ISetHoldLines`
- `ISimpleFilletFeatureData2.HelpPoint`
- `ISimpleFilletFeatureData2.HoldLines`
