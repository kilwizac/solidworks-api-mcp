---
type: method
interface: IAssemblyDoc
member: ResolveAllLightWeightComponents
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [assemblies, core, ui]
---

# IAssemblyDoc.ResolveAllLightWeightComponents

Resolves the lightweight components in this assembly.

## Signature

```csharp
System.Int32 ResolveAllLightWeightComponents(System.Boolean WarnUser)
```

## Parameters

- `WarnUser` (System.Boolean): True prompts the user to resolve components, false does not

## Return Value

Status of resolving the components as defined in swComponentResolveStatus_e

## Remarks

The assembly must be open in its own window. Call ISldWorks::ActivateDoc2 or IModelDoc2::Visible to ensure that it is. If the assembly is only open as a reference in another document, then this method returns swComponentResolveStatus_e.swResolveNotPerformed.

## Examples

- [Get Display Dimensions, GTols, and Surface-finish Symbols (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_Dimensions,_Gtols,_and_Surface-Finish_Symbols_Example_VB.htm)
- [Get Visibility of and Resolve Lightweight Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Visibility_of_and_Resolve_Lightweight_Components_Example_VB.htm)
- [Lock all External References (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Lock_All_External_References_Example_VB.htm)
- [Resolve All Components and Fix a Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Resolve_All_Components_Fix_A_Component_Example_CSharp.htm)
- [Resolve All Components and Fix a Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Resolve_All_Components_Fix_A_Component_Example_VBNET.htm)
- [Resolve All Components and Fix a Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Resolve_All_Components_Fix_A_Component_Example_VB.htm)

## See Also

- `IAssemblyDoc.GetLightWeightComponentCount`
- `IAssemblyDoc.LightweightAllResolved`
- `IAssemblyDoc.ResolveAllLightweight`
- `IAssemblyDoc.ResolveOutOfDateLightWeightComponents`
- `IAssemblyDoc.SetComponentSuppression`
- `IAssemblyDoc.SelectiveOpen`
