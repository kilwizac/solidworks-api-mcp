---
type: method
interface: IComponent2
member: GetSuppression
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [assemblies]
---

# IComponent2.GetSuppression

Obsolete. Superseded by IComponent2::GetSuppression2.

## Signature

```csharp
System.Int32 GetSuppression()
```

## Return Value

Suppression state of this component instance as defined in swComponentSuppressionState_e

## Remarks

Use this method to determine if the component is suppressed, lightweight, or fully resolved. It is critical to know the component's suppression state because lightweight and suppressed components contain only a small subset of data compared to a fully resolved component. For more information, see Work With Lightweight Components.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Access Assembly (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Assembly_Example_CPlusPlus_COM.htm)
- [Change Material Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Material_Properties_Example_VB.htm)
- [Make Assembly Components Lightweight (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Make_Assembly_Components_Lightweight_Example_VB.htm)
- [Get Component State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_State_Example_CSharp.htm)
- [Get Component State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_State_Example_VBNET.htm)
- [Get Component State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_State_Example_VB.htm)

## See Also

- `IAssemblyDoc.LightweightAllResolved`
- `IAssemblyDoc.SetComponentState`
- `IAssemblyDoc.SetComponentSuppression`
- `IComponent2.IsSuppressed`
- `IComponent2.SetSuppression2`
