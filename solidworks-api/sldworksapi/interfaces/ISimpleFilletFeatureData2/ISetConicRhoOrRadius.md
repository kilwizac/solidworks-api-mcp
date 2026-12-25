---
type: method
interface: ISimpleFilletFeatureData2
member: ISetConicRhoOrRadius
returns: void
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.ISetConicRhoOrRadius

Sets the conic rho, conic radius, or circular radius of this fillet.

## Signature

```csharp
void ISetConicRhoOrRadius(System.Object PFilletItem, System.Double ConicRhoVal)
```

## Parameters

- `PFilletItem` (System.Object): Fillet item for which to set ConicRhoVal (see Remarks)
- `ConicRhoVal` (System.Double): Conic rho, conic radius, or circular radius (see Remarks)

## Remarks

Before calling this method, call ISimpleFilletFeatureData2::IGetFilletItemAtIndex to get the pointer with which to specify PFilletItem.

The value specified in ConicRhoVal must match the ISimpleFilletFeatureData2::ConicTypeForCrossSectionProfile setting.

If setting the conic rho value, it must be in the range [0.05, 0.95].

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `ISimpleFilletFeatureData2.SetConicRhoOrRadius`
- `ISimpleFilletFeatureData2.IGetConicRhoOrRadius`
