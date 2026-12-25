---
type: method
interface: IAssemblyDoc
member: GetExplodedViewConfigurationName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.GetExplodedViewConfigurationName

Gets the name of the configuration for the specified exploded view.

## Signature

```csharp
System.String GetExplodedViewConfigurationName(System.String ExplodedViewName)
```

## Parameters

- `ExplodedViewName` (System.String): Name of the exploded view

## Return Value

Name of the configuration for the specified exploded view

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Get Exploded Views for Configuration (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Exploded_Views_for_Configuration_Example_CSharp.htm)
- [Get Exploded Views for Configuration (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Exploded_Views_for_Configuration_Example_VBNET.htm)
- [Get Exploded Views for Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Exploded_Views_for_Configuration_Example_VB.htm)

## See Also

- `IAssemblyDoc.GetExplodedViewCount2`
- `IAssemblyDoc.GetExplodedViewNames2`
- `IAssemblyDoc.CreateExplodedView`
- `IAssemblyDoc.AutoExplode`
- `IAssemblyDoc.ShowExploded2`
- `IAssemblyDoc.ViewExplodeAssembly`
- `IAssemblyDoc.ViewCollapseAssembly`
- `IModelDocExtension.IsExploded`
- `IView.IsExploded`
- `IView.ShowExploded`
