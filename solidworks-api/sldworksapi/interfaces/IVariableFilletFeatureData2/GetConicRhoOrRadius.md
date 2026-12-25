---
type: method
interface: IVariableFilletFeatureData2
member: GetConicRhoOrRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# IVariableFilletFeatureData2.GetConicRhoOrRadius

Gets the conic rho, conic radius, or circular radius of this fillet.

## Signature

```csharp
System.Double GetConicRhoOrRadius(System.Object PFilletItem)
```

## Parameters

- `PFilletItem` (System.Object): Fillet edge for which to get a value (see Remarks)

## Return Value

Conic rho or radius of this fillet

## Remarks

Before calling this method, call IVariableFilletFeatureData2::GetFilletEdgeAtIndex to specify PFilletItem.

The type of value returned by this method corresponds to the IVariableFilletFeatureData2::ConicTypeForCrossSectionProfile setting.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `IVariableFilletFeatureData2.SetConicRhoOrRadius`
- `IVariableFilletFeatureData2.IGetConicRhoOrRadius`
