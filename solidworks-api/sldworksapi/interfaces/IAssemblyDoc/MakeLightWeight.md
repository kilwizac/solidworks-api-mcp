---
type: method
interface: IAssemblyDoc
member: MakeLightWeight
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.MakeLightWeight

Sets the selected components to lightweight.

## Signature

```csharp
void MakeLightWeight()
```

## Remarks

The purpose of this method is to support recording macros. You should use IComponent2::GetSuppression or IComponent2::SetSuppression2 to get or set a component to lightweight.

This method sets the current selected components to lightweight, which is suitable for recording and running macros. IComponent2::GetSuppression and IComponent2::SetSuppression2 operate on the component itself.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Make Assembly Components Lightweight (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Make_Assembly_Components_Lightweight_Example_VB.htm)

## See Also

- `IAssemblyDoc.ResolveAllLightweight`
- `IAssemblyDoc.ResolveAllLightWeightComponents`
- `IAssemblyDoc.ResolveOutOfDateLightWeightComponents`
- `IAssemblyDoc.LightweightAllResolved`
- `IAssemblyDoc.SetComponentState`
- `IComponent2.GetSuppression`
- `IComponent2.SetSuppression2`
- `IAssemblyDoc.SelectiveOpen`
