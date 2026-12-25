---
type: method
interface: ISimpleFilletFeatureData2
member: SetDistance
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.SetDistance

Sets the Distance 2 radius at the specified item of this asymmetric fillet/chamfer.

## Signature

```csharp
void SetDistance(System.Object PFilletItem, System.Double Dist2)
```

## Parameters

- `PFilletItem` (System.Object): Item at which to set the Distance 2 radius
- `Dist2` (System.Double): Distance 2 radius of the asymmetric fillet/chamfer at PFilletItem

## Remarks

Call ISimpleFilletFeatureData2::SetRadius to set the Distance 1 radius.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ISimpleFilletFeatureData2.GetDistance`
- `ISimpleFilletFeatureData2.AsymmetricFillet`
