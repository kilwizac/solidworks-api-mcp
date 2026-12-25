---
type: method
interface: IComponent2
member: FirstFeature
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP5
categories: [assemblies, features]
---

# IComponent2.FirstFeature

Gets the first feature in this component.

## Signature

```csharp
Feature FirstFeature()
```

## Return Value

Pointer to the first feature in this component

## Availability

SOLIDWORKS 2001Plus SP5, Revision Number 10.5

## Examples

- [Select Origin of Assembly Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Origin_of_Assembly_Component_Example_VB.htm)
- [Traverse Assembly and Hide All Sketches (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_and_Hide_All_Sketches_Example_VB.htm)
- [Traverse Assembly at Component and Feature Levels (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Level_Example_VB.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VB.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VBNET.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_CSharp.htm)

## See Also

- `IFeature.GetNextFeature`
- `IFeature.GetNextSubFeature`
- `IFeature.IGetNextFeature`
- `IModelDoc2.FirstFeature`
- `IModelDoc2.IFirstFeature`
- `IPartDoc.FirstFeature`
- `IPartDoc.IFirstFeature`
