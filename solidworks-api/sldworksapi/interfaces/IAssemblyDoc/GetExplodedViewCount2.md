---
type: method
interface: IAssemblyDoc
member: GetExplodedViewCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.GetExplodedViewCount2

Gets the number of exploded views in the specified configuration.

## Signature

```csharp
System.Int32 GetExplodedViewCount2(System.String ConfigurationName)
```

## Parameters

- `ConfigurationName` (System.String): Name of the configuration

## Return Value

Number of exploded views in the specified configuration

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Get Exploded Views for Configuration (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Exploded_Views_for_Configuration_Example_CSharp.htm)
- [Get Exploded Views for Configuration (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Exploded_Views_for_Configuration_Example_VBNET.htm)
- [Get Exploded Views for Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Exploded_Views_for_Configuration_Example_VB.htm)

## See Also

- `IAssemblyDoc.GetExplodedViewNames2`
- `IAssemblyDoc.GetExplodedViewConfigurationName`
- `IAssemblyDoc.CreateExplodedView`
- `IAssemblyDoc.AutoExplode`
- `IAssemblyDoc.ShowExploded2`
- `IAssemblyDoc.ViewCollapseAssembly`
- `IAssemblyDoc.ViewExplodeAssembly`
- `IModelDocExtension.IsExploded`
- `IView.IsExploded`
- `IView.ShowExploded`
