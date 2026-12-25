---
type: method
interface: IComponent2
member: GetSpecificTransform
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies]
---

# IComponent2.GetSpecificTransform

Get the collapsed or exploded transform of a component when the assembly is exploded.

## Signature

```csharp
System.Object GetSpecificTransform(System.Boolean IgnoreExplode)
```

## Parameters

- `IgnoreExplode` (System.Boolean): True to get the component's collapsed transform when the assembly is exploded, false to get the component's exploded transform when the assembly is exploded

## Return Value

Transform

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Get Collapsed Transform of Component in Exploded View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Collapsed_Transform_of_Component_in_Exploded_View_Example_CSharp.htm)
- [Get Collapsed Transform of Component in Exploded View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Collapsed_Transform_of_Component_in_Exploded_View_Example_VBNET.htm)
- [Get Collapsed Transform of Component in Exploded View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Collapsed_Transform_of_Component_in_Exploded_View_Example_VB.htm)

## See Also

- `IComponent2.GetTotalTransform`
- `IComponent2.SetTransformAndSolve2`
- `IComponent2.PresentationTransform`
- `IComponent2.Transform2`
