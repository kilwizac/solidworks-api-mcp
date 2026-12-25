---
type: property
interface: IModelDocExtension
member: IncludeMassPropertiesOfHiddenBodies
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP3
categories: [core, ui]
readonly: false
---

# IModelDocExtension.IncludeMassPropertiesOfHiddenBodies

Gets or sets whether to include the mass properties of hidden components in the assembly.

## Signature

```csharp
System.Boolean IncludeMassPropertiesOfHiddenBodies {get; set;}
```

## Return Value

True to include the mass properties of hidden components in the assembly, false to not

## Availability

SOLIDWORKS 2009 SP03, Revision Number 17.3

## Examples

- [Get Mass Properties of Visible and Hidden Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_of_Visible_and_Hidden_Components_Example_CSharp.htm)
- [Get Mass Properties of Visible and Hidden Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_of_Visible_and_Hidden_Components_Example_VBNET.htm)
- [Get Mass Properties of Visible and Hidden Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_of_Visible_and_Hidden_Components_Example_VB.htm)

## See Also

- `IAssemblyDoc.HasUnloadedComponents`
- `IAssemblyDoc.HideComponent`
- `IAssemblyDoc.ISetComponentVisibility`
- `IAssemblyDoc.SetComponentVisibility`
- `IComponent2.HasUnloadedComponents`
- `IComponent2.IsHidden`
- `IModelDoc2.HideComponent2`
- `IModelDocExtension.CreateMassProperty`
