---
type: method
interface: ISimpleFilletFeatureData2
member: IGetRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ISimpleFilletFeatureData2.IGetRadius

Gets the radius value for specified fillet item.

## Signature

```csharp
System.Double IGetRadius(System.Object PFilletItem)
```

## Parameters

- `PFilletItem` (System.Object): Fillet item whose radius you want

## Return Value

Radius value

## Remarks

To obtain a pointer to a fillet item, see ISimpleFilletFeatureData2::GetFilletItemAtIndex and ISimpleFilletFeatureData2::FilletItemsCount. Fillets can be made from multiple edges or faces and these methods get a pointer to any of the entities that helped to create the particular fillet and pass it into the PFilletItem parameter of this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISimpleFilletFeatureData2.ISetRadius`
- `ISimpleFilletFeatureData2.SetRadius`
- `ISimpleFilletFeatureData2.DefaultRadius`
- `ISimpleFilletFeatureData2.IsMultipleRadius`
