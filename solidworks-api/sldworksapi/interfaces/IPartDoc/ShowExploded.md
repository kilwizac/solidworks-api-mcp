---
type: method
interface: IPartDoc
member: ShowExploded
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [core, parts, ui]
---

# IPartDoc.ShowExploded

Displays the specified explode view for this multibody part.

## Signature

```csharp
System.Boolean ShowExploded(System.Boolean ShowIt, System.String ExplodeViewName)
```

## Parameters

- `ShowIt` (System.Boolean): True to show ExplodeViewName in its exploded state, false to show it in its collapsed state
- `ExplodeViewName` (System.String): Name of the explode view to show

## Return Value

True if the explode view displays correctly, false if not

## Remarks

This method only works with explode views in the current, active configuration.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IPartExplodeStep](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPartExplodeStep.html)

## See Also

- `IPartDoc.GetExplodedViewConfigurationName`
- `IPartDoc.GetExplodedViewNames`
