---
type: method
interface: IVariableFilletFeatureData2
member: GetRadius2
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IVariableFilletFeatureData2.GetRadius2

Gets the value of the Distance 1 radius at the specified vertex.

## Signature

```csharp
System.Double GetRadius2(Vertex PFilletItem, out System.Boolean IsAssigned)
```

## Parameters

- `PFilletItem` (Vertex): Vertex at which to get the radius
- `IsAssigned` (System.Boolean): True if the radius is assigned to a control point, false if not

## Return Value

Fillet radius at the vertex specified by PFilletItem for the symmetric fillet; Distance 1 radius at the vertex for the asymmetric fillet (see Remarks)

## Remarks

Call IVariableFilletFeatureData2::GetDistance to get the Distance 2 radius at the vertex for the asymmetric fillet.

## Availability

SOLIDWORKS 2003 SP0 and later

## Examples

- [IVariableFilletFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IVariableFilletFeatureData2.html)

## See Also

- `IVariableFilletFeatureData2.ISetRadius`
- `IVariableFilletFeatureData2.SetRadius`
- `IVariableFilletFeatureData2.DefaultRadius`
- `IVariableFilletFeatureData2.GetConicRhoOrRadius2`
