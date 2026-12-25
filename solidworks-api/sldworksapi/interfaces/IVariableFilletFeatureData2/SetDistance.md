---
type: method
interface: IVariableFilletFeatureData2
member: SetDistance
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IVariableFilletFeatureData2.SetDistance

Sets the Distance 2 radius for this asymmetric fillet.

## Signature

```csharp
void SetDistance(System.Object PFilletItem, System.Double Dist2)
```

## Parameters

- `PFilletItem` (System.Object): Vertex at which to set the Distance 2 radius
- `Dist2` (System.Double): Distance 2 radius at the vertex specified by PFilletItem

## Remarks

Call IVariableFilletFeatureData2::SetRadius to set the Distance 1 radius at the vertex.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IVariableFilletFeatureData2.GetDistance`
