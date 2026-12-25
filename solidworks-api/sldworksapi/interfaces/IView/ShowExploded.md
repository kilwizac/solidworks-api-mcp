---
type: method
interface: IView
member: ShowExploded
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings, ui]
---

# IView.ShowExploded

Shows an exploded assembly in this drawing view.

## Signature

```csharp
System.Boolean ShowExploded(System.Boolean ShowIt)
```

## Parameters

- `ShowIt` (System.Boolean): True if you want this drawing view to display the exploded state of the current assembly configuration, false if you want this drawing view to display the collapsed state

## Return Value

True if successful in displaying the exploded assembly state, false if not

## Remarks

The explode state that is displayed is based on the current assembly configuration used by this drawing view

## See Also

- `IView.IsExploded`
- `IModelDocExtension.IsExploded`
- `IAssemblyDoc.AutoExplode`
- `IAssemblyDoc.CreateExplodedView`
- `IAssemblyDoc.GetExplodedViewConfigurationName`
- `IAssemblyDoc.GetExplodedViewCount2`
- `IAssemblyDoc.GetExplodedViewNames2`
- `IAssemblyDoc.ShowExploded2`
- `IAssemblyDoc.ViewCollapseAssembly`
- `IAssemblyDoc.ViewExplodeAssembly`
