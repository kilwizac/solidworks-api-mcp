---
type: method
interface: IComponent2
member: IsSuppressed
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IComponent2.IsSuppressed

Gets whether this component is suppressed.

## Signature

```csharp
System.Boolean IsSuppressed()
```

## Return Value

True if this component is suppressed, false if not

## Remarks

The suppression state of a component can vary based on the active configuration. You might want to use IComponent2::GetSuppression, which returns the specific suppression state of the component.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Change Material Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Material_Properties_Example_VB.htm)
- [Get and Set Component's Suppression State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Component_s_Suppression_State_Example_VB.htm)
- [Get Transforms of Assembly Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Transforms_of_Assembly_Components_Example_VB.htm)
- [Make Assembly Components Lightweight (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Make_Assembly_Components_Lightweight_Example_VB.htm)

## See Also

- `IAssemblyDoc.LightweightAllResolved`
- `IAssemblyDoc.SetComponentSuppression`
- `IComponent2.GetSuppression`
- `IComponent2.SetSuppression2`
- `IFeature.IsSuppressed2`
- `IFeature.SetSuppression2`
- `IFeature.ISetSuppression2`
