---
type: property
interface: ISimpleFilletFeatureData2
member: ConicTypeForCrossSectionProfile
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ISimpleFilletFeatureData2.ConicTypeForCrossSectionProfile

Gets or sets the cross-sectional profile for this simple fillet.

## Signature

```csharp
System.Int32 ConicTypeForCrossSectionProfile {get; set;}
```

## Return Value

Type of cross-sectional profile as defined in swFeatureFilletProfileType_e

## Remarks

This property is valid only if ISimpleFilletFeatureData2::CurvatureContinuous is set to false.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [ISimpleFilletFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISimpleFilletFeatureData2.html)

## See Also

- `ISimpleFilletFeatureData2.Initialize`
- `ISimpleFilletFeatureData2.RoundCorners`
