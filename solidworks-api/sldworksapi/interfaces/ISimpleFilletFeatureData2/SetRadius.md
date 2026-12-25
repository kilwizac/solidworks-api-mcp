---
type: method
interface: ISimpleFilletFeatureData2
member: SetRadius
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ISimpleFilletFeatureData2.SetRadius

Sets the radius at the specified fillet item.

## Signature

```csharp
void SetRadius(System.Object PFilletItem, System.Double Radius)
```

## Parameters

- `PFilletItem` (System.Object): Fillet item at which to set the radius
- `Radius` (System.Double): Radius of the symmetric fillet at PFilletItem; Distance 1 radius of the asymmetric fillet

## Remarks

Before calling this method, call ISimpleFilletFeatureData2::GetFilletItemAtIndex to get the pointer with which to specify PFilletItem.

Call ISimpleFilletFeatureData2::SetDistance to set the Distance 2 radius at PFilletItem of the asymmetric fillet.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISimpleFilletFeatureData2.GetRadius`
- `ISimpleFilletFeatureData2.IGetRadius`
- `ISimpleFilletFeatureData2.ISetRadius`
- `ISimpleFilletFeatureData2.DefaultRadius`
- `ISimpleFilletFeatureData2.IsMultipleRadius`
- `ISimpleFilletFeatureData2.AsymmetricFillet`
