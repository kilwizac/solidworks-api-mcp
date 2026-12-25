---
type: method
interface: IVariableFilletFeatureData2
member: ISetConicRhoOrRadius
returns: void
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# IVariableFilletFeatureData2.ISetConicRhoOrRadius

Sets the conic rho, conic radius, or circular radius of this fillet.

## Signature

```csharp
void ISetConicRhoOrRadius(Vertex PFilletItem, System.Double ConicRhoVal)
```

## Parameters

- `PFilletItem` (Vertex): Fillet edge for which to set ConicRhoVal (see Remarks)
- `ConicRhoVal` (System.Double): Conic rho, conic radius, or circular radius (see Remarks)

## Remarks

Before calling this method, call IVariableFilletFeatureData2::IGetFilletEdgeAtIndex to specify PFilletItem.

The type of ConicRhoVal must match the IVariableFilletFeatureData2::ConicTypeForCrossSectionProfile setting.

If setting the conic rho value, it must be in the range [0.05, 0.95].

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `IVariableFilletFeatureData2.IGetConicRhoOrRadius`
- `IVariableFilletFeatureData2.SetConicRhoOrRadius`
- `IVariableFilletFeatureData2.ISetRadius`
