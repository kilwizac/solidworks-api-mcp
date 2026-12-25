---
type: property
interface: ISimpleFilletFeatureData2
member: DefaultConicRhoOrRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ISimpleFilletFeatureData2.DefaultConicRhoOrRadius

Gets or sets the default conic rho or radius.

## Signature

```csharp
System.Double DefaultConicRhoOrRadius {get; set;}
```

## Return Value

Default conic rho or conic radius (see Remarks)

## Remarks

The type of value of this property must match the ISimpleFilletFeatureData2::ConicTypeForCrossSectionProfile setting.

If setting the conic rho value, it must be in the range [0.05, 0.95].

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [ISimpleFilletFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISimpleFilletFeatureData2.html)

## See Also

- `ISimpleFilletFeatureData2.DefaultRadius`
