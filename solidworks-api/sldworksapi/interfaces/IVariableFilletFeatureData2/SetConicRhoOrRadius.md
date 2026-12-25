---
type: method
interface: IVariableFilletFeatureData2
member: SetConicRhoOrRadius
returns: void
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# IVariableFilletFeatureData2.SetConicRhoOrRadius

Sets the conic rho or radius for the specified fillet item.

## Signature

```csharp
void SetConicRhoOrRadius(System.Object PFilletItem, System.Double ConicRhoVal)
```

## Parameters

- `PFilletItem` (System.Object): Fillet item for which to set ConicRhoVal (see Remarks)
- `ConicRhoVal` (System.Double): Conic rho or radius (see Remarks)

## Remarks

Before calling this method, call IVariableFilletFeatureData2::GetFilletEdgeAtIndex to specify PFilletItem.

If IVariableFilletFeatureData2::ConicTypeForCrossSectionProfile is set to swFeatureFilletProfileType_e.:
- swFeatureFilletConicRadius (symmetric fillet only), then specify ConicRhoVal with a radius.
- swFeatureFilletConicRho (symmetric or asymmetric fillet), then specify ConicRhoVal with the conic rho value in the range [0.05, 0.95].

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `IVariableFilletFeatureData2.GetConicRhoOrRadius2`
- `IVariableFilletFeatureData2.ISetConicRhoOrRadius`
- `IVariableFilletFeatureData2.SetRadius`
