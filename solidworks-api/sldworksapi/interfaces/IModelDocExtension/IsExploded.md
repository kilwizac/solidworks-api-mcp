---
type: method
interface: IModelDocExtension
member: IsExploded
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [core, ui]
---

# IModelDocExtension.IsExploded

Gets the name of the exploded view currently shown in the model.

## Signature

```csharp
System.Boolean IsExploded(out System.String ViewName)
```

## Parameters

- `ViewName` (System.String): Name of the exploded view currently shown in the model or an empty string if the model is collapsed

## Return Value

True if the specified exploded view is currently shown in the model, false if the model is currently collapsed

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
- `IAssemblyDoc.GetExplodedViewNames2`
- `IAssemblyDoc.ShowExploded2`
- `IAssemblyDoc.ViewCollapseAssembly`
- `IAssemblyDoc.ViewExplodeAssembly`
- `IView.IsExploded`
- `IView.ShowExploded`
