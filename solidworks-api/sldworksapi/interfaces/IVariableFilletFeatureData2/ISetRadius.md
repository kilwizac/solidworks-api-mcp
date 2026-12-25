---
type: method
interface: IVariableFilletFeatureData2
member: ISetRadius
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IVariableFilletFeatureData2.ISetRadius

Sets the radius value for specified fillet item.

## Signature

```csharp
void ISetRadius(Vertex PFilletItem, System.Double Radius)
```

## Parameters

- `PFilletItem` (Vertex): Vertex whose radius to set
- `Radius` (System.Double): Radius

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IVariableFilletFeatureData2.SetRadius`
- `IVariableFilletFeatureData2.DefaultRadius`
- `IVariableFilletFeatureData2.GetRadius2`
- `IVariableFilletFeatureData2.ISetConicRhoOrRadius`
