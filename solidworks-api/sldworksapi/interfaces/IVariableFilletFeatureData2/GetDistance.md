---
type: method
interface: IVariableFilletFeatureData2
member: GetDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IVariableFilletFeatureData2.GetDistance

Gets the Distance 2 radius for this asymmetric fillet.

## Signature

```csharp
System.Double GetDistance(System.Object PFilletItem)
```

## Parameters

- `PFilletItem` (System.Object): Vertex at which to get the radius

## Return Value

Distance 2 radius at the vertex for the asymmetric fillet

## Remarks

Call IVariableFilletFeatureData2::GetRadius2 to get the Distance 1 radius at the vertex for this asymmetric fillet.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

See the IVariableFilletFeatureData2 examples.

## See Also

- `IVariableFilletFeatureData2.SetDistance`
