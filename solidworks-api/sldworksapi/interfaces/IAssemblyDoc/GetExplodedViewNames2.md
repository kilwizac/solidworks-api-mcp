---
type: method
interface: IAssemblyDoc
member: GetExplodedViewNames2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.GetExplodedViewNames2

Gets the names of the exploded views in the specified configuration.

## Signature

```csharp
System.Object GetExplodedViewNames2(System.String ConfigurationName)
```

## Parameters

- `ConfigurationName` (System.String): Name of the configuration

## Return Value

Array of strings of the names of the exploded views in the specified configuration

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Get Exploded Views for Configuration (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Exploded_Views_for_Configuration_Example_CSharp.htm)
- [Get Exploded Views for Configuration (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Exploded_Views_for_Configuration_Example_VBNET.htm)
- [Get Exploded Views for Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Exploded_Views_for_Configuration_Example_VB.htm)

## See Also

- `IAssemblyDoc.AutoExplode`
- `IAssemblyDoc.CreateExplodedView`
- `IAssemblyDoc.GetExplodedViewConfigurationName`
- `IAssemblyDoc.GetExplodedViewCount2`
- `IAssemblyDoc.ShowExploded2`
- `IAssemblyDoc.ViewCollapseAssembly`
- `IAssemblyDoc.ViewExplodeAssembly`
- `IModelDocExtension.IsExploded`
- `IView.IsExploded`
- `IView.ShowExploded`
