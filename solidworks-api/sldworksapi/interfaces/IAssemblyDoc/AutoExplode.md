---
type: method
interface: IAssemblyDoc
member: AutoExplode
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [assemblies, core, ui]
---

# IAssemblyDoc.AutoExplode

Automatically generates an exploded view of the current assembly configuration.

## Signature

```csharp
System.Boolean AutoExplode()
```

## Return Value

True if the exploded view is automatically generated, false if not

## Remarks

This method creates only one exploded view per assembly configuration. To create multiple exploded views, use IAssemblyDoc::CreateExplodedView.

It is difficult to get the exploded view perfect without some user interaction. However, this method makes an attempt based on the current mate conditions.

## Examples

- [IExplodeStep](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IExplodeStep.html)
- [Access Assembly (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Assembly_Example_CPlusPlus_COM.htm)
- [Insert Explode Line Sketch and Route Line (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Exploded_Line_Sketch_and_Route_Line_Example_VBNET.htm)
- [Insert Explode Line Sketch and Route Line (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Exploded_Line_Sketch_and_Route_Line_Example_VB.htm)
- [Insert Explode Line Sketch and Route Line (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Exploded_Line_Sketch_and_Route_Line_Example_CSharp.htm)

## See Also

- `IAssemblyDoc.GetExplodedViewConfigurationName`
- `IAssemblyDoc.GetExplodedViewCount2`
- `IAssemblyDoc.GetExplodedViewNames2`
- `IAssemblyDoc.ShowExploded2`
- `IAssemblyDoc.ViewCollapseAssembly`
- `IAssemblyDoc.ViewExplodeAssembly`
- `IModelDocExtension.IsExploded`
- `ISketchManager.InsertExplodeLineSketch`
- `IView.IsExploded`
- `IView.ShowExploded`
- `IConfiguration.AddRadialExplodeStep`
- `IConfiguration.AddExplodeStep2`
