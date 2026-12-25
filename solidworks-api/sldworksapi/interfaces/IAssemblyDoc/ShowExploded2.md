---
type: method
interface: IAssemblyDoc
member: ShowExploded2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.ShowExploded2

Displays the specified exploded view for the current assembly configuration.

## Signature

```csharp
System.Boolean ShowExploded2(System.Boolean ShowIt, System.String ExplodeViewName)
```

## Parameters

- `ShowIt` (System.Boolean): True if you want to show ExplodeViewName in its exploded state, false if you want to show it in its collapsed state
- `ExplodeViewName` (System.String): Name of the exploded view to show

## Return Value

True if the exploded view displays, false if not

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Create Exploded Views of an Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Exploded_Views_Example_VB.htm)
- [Create Exploded Views of an Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Exploded_Views_Example_VBNET.htm)
- [Create Exploded Views of an Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Exploded_Views_Example_CSharp.htm)

## See Also

- `IAssemblyDoc.AutoExplode`
- `IAssemblyDoc.CreateExplodedView`
- `IAssemblyDoc.GetExplodedViewConfigurationName`
- `IAssemblyDoc.GetExplodedViewCount2`
- `IAssemblyDoc.GetExplodedViewNames2`
- `IAssemblyDoc.ViewCollapseAssembly`
- `IAssemblyDoc.ViewExplodeAssembly`
- `IModelDocExtension.IsExploded`
- `IView.IsExploded`
- `IView.ShowExploded`
