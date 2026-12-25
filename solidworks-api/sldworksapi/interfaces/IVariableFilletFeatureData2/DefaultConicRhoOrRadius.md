---
type: property
interface: IVariableFilletFeatureData2
member: DefaultConicRhoOrRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IVariableFilletFeatureData2.DefaultConicRhoOrRadius

Gets or sets the default conic rho or conic radius of this fillet.

## Signature

```csharp
System.Double DefaultConicRhoOrRadius {get; set;}
```

## Return Value

Default conic rho or conic radius (see Remarks)

## Remarks

If IVariableFilletFeatureData2::ConicTypeForCrossSectionProfile is set to swFeatureFilletProfileType_e.:
- swFeatureFilletConicRadius (symmetric fillet only), then this property gets or sets a radius.
- swFeatureFilletConicRho (symmetric or asymmetric fillet), then this property gets or sets a conic rho value in the range [0.05, 0.95].

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `IVariableFilletFeatureData2.DefaultRadius`
- `IVariableFilletFeatureData2.DefaultDistance`
