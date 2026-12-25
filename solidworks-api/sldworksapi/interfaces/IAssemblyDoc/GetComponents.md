---
type: method
interface: IAssemblyDoc
member: GetComponents
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.GetComponents

Gets all of the components in the active configuration of this assembly.

## Signature

```csharp
System.Object GetComponents(System.Boolean ToplevelOnly)
```

## Parameters

- `ToplevelOnly` (System.Boolean): True to get only the top-level components of the FeatureManager design tree, false to get both the top-level and child components in the FeatureManager design tree

## Return Value

Array of IComponent2s (see Remarks)

## Remarks

The components returned by this method can be in any order. You should not rely on the order to indicate anything about children or parents. If the hierarchy and order are important, then use IModelDoc2::FirstFeature, IFeature::GetTypeName2, IFeature::GetSpecificFeature2, IComponent2::FirstFeature, and IFeature::GetNextFeature to retrieve your information.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Insert MidSurface in Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_MidSurface_in_Component_Example_CSharp.htm)
- [Insert MidSurface in Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_MidSurface_in_Component_Example_VBNET.htm)
- [Insert MidSurface in Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_MidSurface_in_Component_Example_VB.htm)
- [Get Mates (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_Example_VBNET.htm)
- [Get Mates (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_Example_CSharp.htm)

## See Also

- `IAssemblyDoc.IGetComponents`
- `IAssemblyDoc.GetComponentCount`
- `IComponent2.GetChildren`
- `IComponent2.GetParent`
- `IConfiguration.GetRootComponent3`
- `IConfiguration.IGetRootComponent2`
- `IConfigurationManager.ActiveConfiguration`
- `IAssemblyDoc.SelectiveOpen`
- `IAssemblyDoc.GetComponentByID`
