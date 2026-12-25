---
type: method
interface: ISimpleFilletFeatureData2
member: ISetRadius
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ISimpleFilletFeatureData2.ISetRadius

Sets the radius value for specified fillet item.

## Signature

```csharp
void ISetRadius(System.Object PFilletItem, System.Double Radius)
```

## Parameters

- `PFilletItem` (System.Object): Fillet item whose radius you want
- `Radius` (System.Double): Radius value

## Remarks

To obtain a pointer to a fillet item, see ISimpleFilletFeatureData2::GetFilletItemAtIndex and ISimpleFilletFeatureData2::FilletItemsCount. Fillets can be made from multiple edges or faces and these methods get a pointer to any of the entities that helped to create the particular fillet and pass it into the PFilletItem parameter of this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISimpleFilletFeatureData2.GetRadius`
- `ISimpleFilletFeatureData2.IGetRadius`
- `ISimpleFilletFeatureData2.SetRadius`
- `ISimpleFilletFeatureData2.DefaultRadius`
- `ISimpleFilletFeatureData2.IsMultipleRadius`
