---
type: method
interface: IAssemblyDoc
member: CreateExplodedView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.CreateExplodedView

Creates an explode view of the active assembly configuration.

## Signature

```csharp
System.Boolean CreateExplodedView()
```

## Return Value

True if the explode view is successfully created, false if not

## Remarks

Call this method multiple times to add multiple explode views to the active assembly configuration.

Perfect explode views often require user interaction. This method attempts to create a perfect explode view based on the current mate conditions.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Create Exploded Views of an Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Exploded_Views_Example_VB.htm)
- [Create Exploded Views of an Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Exploded_Views_Example_VBNET.htm)
- [Create Exploded Views of an Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Exploded_Views_Example_CSharp.htm)

## See Also

- `IAssemblyDoc.AutoExplode`
- `IAssemblyDoc.GetExplodedViewConfigurationName`
- `IAssemblyDoc.GetExplodedViewCount2`
- `IAssemblyDoc.GetExplodedViewNames2`
- `IAssemblyDoc.ShowExploded2`
- `IAssemblyDoc.ViewCollapseAssembly`
- `IAssemblyDoc.ViewExplodeAssembly`
- `IModelDocExtension.IsExploded`
- `IView.IsExploded`
- `IView.ShowExploded`
- `IConfiguration.AddRadialExplodeStep`
- `IConfiguration.AddExplodeStep2`
